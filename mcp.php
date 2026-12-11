<?php
/**
 * Servidor MCP (Model Context Protocol) do site, em https://danielmaximianoadvogados.com.br/mcp
 * (o .htaccess encaminha /mcp para este arquivo). Descrito em /.well-known/mcp/server-card.json.
 *
 * Transporte Streamable HTTP sem sessão: cada POST traz uma mensagem JSON-RPC e recebe a
 * resposta em JSON. Somente leitura e sem autenticação: só devolve informações públicas do
 * escritório, lidas de dados/escritorio.json e das páginas em Markdown (geradas pelo npm run montar).
 */
declare(strict_types=1);

const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const DEFAULT_PROTOCOL = '2025-06-18';
const PAGES = [
    'inicio' => 'index.md',
    'sobre' => 'sobre/index.md',
    'contato' => 'contato/index.md',
    'termos-de-uso' => 'termos-de-uso/index.md',
    'politica-de-privacidade' => 'politica-de-privacidade/index.md',
];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function send(int $status, $body = null): void
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    exit;
}

function rpcError($id, int $code, string $message): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function textResult($value, bool $isError = false): array
{
    $text = is_string($value) ? $value : json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    $result = ['content' => [['type' => 'text', 'text' => $text]]];
    if ($isError) {
        $result['isError'] = true;
    }
    return $result;
}

function firm(): array
{
    static $data = null;
    if ($data === null) {
        $raw = @file_get_contents(__DIR__ . '/dados/escritorio.json');
        $data = $raw === false ? null : json_decode($raw, true);
        if (!is_array($data)) {
            throw new RuntimeException('Dados do escritório indisponíveis.');
        }
    }
    return $data;
}

function normalize(string $value): string
{
    $value = function_exists('mb_strtolower') ? mb_strtolower($value, 'UTF-8') : strtolower($value);
    return strtr($value, [
        'á' => 'a', 'à' => 'a', 'â' => 'a', 'ã' => 'a', 'é' => 'e', 'ê' => 'e', 'í' => 'i',
        'ó' => 'o', 'ô' => 'o', 'õ' => 'o', 'ú' => 'u', 'ü' => 'u', 'ç' => 'c',
    ]);
}

function emptyObject(): stdClass
{
    return new stdClass();
}

function tools(): array
{
    $noInput = ['type' => 'object', 'properties' => emptyObject(), 'additionalProperties' => false];
    $readOnly = ['readOnlyHint' => true, 'openWorldHint' => false];
    return [
        [
            'name' => 'get_firm_info',
            'title' => 'Firm profile',
            'description' => 'Returns the public profile of the Daniel Maximiano Advogados law firm (Canaã dos Carajás, Pará, Brazil): description, location, founder, phone, WhatsApp, e-mail, Instagram, mission and values, and the site\'s pages. Content is in Brazilian Portuguese.',
            'inputSchema' => $noInput,
            'annotations' => $readOnly,
        ],
        [
            'name' => 'list_practice_areas',
            'title' => 'Practice areas',
            'description' => 'Lists the law firm\'s practice areas (e.g. business, labor, civil, criminal, social security, environmental and real estate law) with a summary of each. Pass `area` to get the full description and list of services of one area.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'area' => ['type' => 'string', 'description' => 'Optional. Part of the area name, in Portuguese, e.g. "Trabalhista" or "Previdenciário".'],
                ],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'list_team',
            'title' => 'Team',
            'description' => 'Lists the firm\'s lawyers and staff with their role, education and specialties.',
            'inputSchema' => $noInput,
            'annotations' => $readOnly,
        ],
        [
            'name' => 'get_page_markdown',
            'title' => 'Read a page',
            'description' => 'Returns one page of the site as Markdown: home (inicio), about (sobre), contact (contato), terms of use (termos-de-uso) or privacy policy (politica-de-privacidade).',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'page' => ['type' => 'string', 'enum' => array_keys(PAGES), 'description' => 'Which page to read.'],
                ],
                'required' => ['page'],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'create_whatsapp_link',
            'title' => 'WhatsApp link',
            'description' => 'Builds a WhatsApp link that opens a chat with the firm with a pre-filled message. It does not send anything: the user must open the link and send the message themselves. Contacting the firm does not create an attorney-client relationship.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'message' => ['type' => 'string', 'description' => 'Message to pre-fill, preferably in Portuguese.', 'maxLength' => 1000],
                ],
                'required' => ['message'],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
    ];
}

function callTool(string $name, array $args): array
{
    switch ($name) {
        case 'get_firm_info':
            $data = firm();
            $profile = $data;
            unset($profile['practiceAreas'], $profile['team']);
            $profile['practiceAreas'] = array_column($data['practiceAreas'], 'title');
            $profile['teamSize'] = count($data['team']);
            return textResult($profile);

        case 'list_practice_areas':
            $areas = firm()['practiceAreas'];
            $query = isset($args['area']) && is_string($args['area']) ? normalize(trim($args['area'])) : '';
            if ($query === '') {
                return textResult(array_map(function (array $a): array {
                    return ['title' => $a['title'], 'summary' => $a['summary']];
                }, $areas));
            }
            foreach ($areas as $area) {
                if (strpos(normalize($area['title']), $query) !== false) {
                    return textResult($area['detailsMarkdown']);
                }
            }
            return textResult('Nenhuma área encontrada. Áreas: ' . implode(', ', array_column($areas, 'title')) . '.', true);

        case 'list_team':
            return textResult(firm()['team']);

        case 'get_page_markdown':
            $page = isset($args['page']) && is_string($args['page']) ? $args['page'] : '';
            if (!array_key_exists($page, PAGES)) {
                return textResult('Página desconhecida. Use: ' . implode(', ', array_keys(PAGES)) . '.', true);
            }
            $markdown = @file_get_contents(__DIR__ . '/' . PAGES[$page]);
            return $markdown === false ? textResult('Página indisponível.', true) : textResult($markdown);

        case 'create_whatsapp_link':
            $message = isset($args['message']) && is_string($args['message']) ? $args['message'] : '';
            $message = function_exists('mb_substr') ? mb_substr($message, 0, 1000, 'UTF-8') : substr($message, 0, 1000);
            return textResult(firm()['contact']['whatsapp'] . '?text=' . rawurlencode($message));
    }
    throw new InvalidArgumentException("Unknown tool: $name");
}

/** Responde a uma mensagem JSON-RPC; devolve null para notificações e respostas. */
function handle($message): ?array
{
    if (!is_array($message) || ($message['jsonrpc'] ?? null) !== '2.0' || !isset($message['method']) || !is_string($message['method'])) {
        return is_array($message) && array_key_exists('id', $message) && !isset($message['method'])
            ? null
            : rpcError(null, -32600, 'Invalid Request');
    }
    if (!array_key_exists('id', $message)) {
        return null;
    }
    $id = $message['id'];
    $params = isset($message['params']) && is_array($message['params']) ? $message['params'] : [];

    try {
        switch ($message['method']) {
            case 'initialize':
                $requested = isset($params['protocolVersion']) && is_string($params['protocolVersion']) ? $params['protocolVersion'] : '';
                $result = [
                    'protocolVersion' => in_array($requested, PROTOCOL_VERSIONS, true) ? $requested : DEFAULT_PROTOCOL,
                    'capabilities' => ['tools' => ['listChanged' => false]],
                    'serverInfo' => ['name' => 'daniel-maximiano-advogados', 'title' => 'Daniel Maximiano Advogados', 'version' => '1.0.0'],
                    'instructions' => 'Read-only public information about the Daniel Maximiano Advogados law firm (Canaã dos Carajás, PA, Brazil). Content is in Brazilian Portuguese and informational only; it is not legal advice.',
                ];
                break;
            case 'ping':
                $result = emptyObject();
                break;
            case 'tools/list':
                $result = ['tools' => tools()];
                break;
            case 'tools/call':
                $name = isset($params['name']) && is_string($params['name']) ? $params['name'] : '';
                $known = array_column(tools(), 'name');
                if (!in_array($name, $known, true)) {
                    return rpcError($id, -32602, "Unknown tool: $name");
                }
                $args = isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : [];
                try {
                    $result = callTool($name, $args);
                } catch (RuntimeException $e) {
                    $result = textResult($e->getMessage(), true);
                }
                break;
            default:
                return rpcError($id, -32601, 'Method not found');
        }
    } catch (Throwable $e) {
        return rpcError($id, -32603, 'Internal error');
    }
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    send(204);
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    send(405, rpcError(null, -32000, 'Method not allowed: send JSON-RPC messages with POST. See https://danielmaximianoadvogados.com.br/.well-known/mcp/server-card.json'));
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$input = json_decode($raw === false ? '' : $raw, true);
if ($input === null) {
    send(400, rpcError(null, -32700, 'Parse error'));
}

if (is_array($input) && $input !== [] && array_keys($input) === range(0, count($input) - 1)) {
    $responses = array_values(array_filter(array_map('handle', array_slice($input, 0, 20))));
    $responses === [] ? send(202) : send(200, $responses);
}

$response = handle($input);
$response === null ? send(202) : send(200, $response);
