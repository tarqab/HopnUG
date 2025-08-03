<?php
// Include configuration
require_once 'config-secure.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration from config.php
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8", DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit();
}

// Get the request method and path
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Remove the base path to get the actual endpoint
// Handle different possible base paths
$possiblePaths = [
    '/api/index.php',
    '/backend-simple/index.php',
    '/index.php'
];

$path = $_SERVER['REQUEST_URI'];
foreach ($possiblePaths as $basePath) {
    if (strpos($path, $basePath) === 0) {
        $path = substr($path, strlen($basePath));
        break;
    }
}

// If no base path found, use the full path
if ($path === $_SERVER['REQUEST_URI']) {
    $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
}

// Simple routing
switch ($path) {
    case '/services':
    case '/api/services':
        handleServices($method, $pdo);
        break;
    case '/ai-agents':
    case '/api/ai-agents':
        handleAIAgents($method, $pdo);
        break;
    case '/projects':
    case '/api/projects':
        handleProjects($method, $pdo);
        break;
    case '/users':
    case '/api/users':
        handleUsers($method, $pdo);
        break;
    default:
        http_response_code(404);
        echo json_encode([
            'error' => 'Endpoint not found', 
            'path' => $path,
            'request_uri' => $_SERVER['REQUEST_URI'],
            'available_endpoints' => ['/services', '/ai-agents', '/projects', '/users']
        ]);
        break;
}

function handleServices($method, $pdo) {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT * FROM services");
            $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($services);
            break;
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            $stmt = $pdo->prepare("INSERT INTO services (title, description, icon) VALUES (?, ?, ?)");
            $stmt->execute([$data['title'], $data['description'], $data['icon'] ?? null]);
            echo json_encode(['id' => $pdo->lastInsertId(), 'message' => 'Service created']);
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
}

function handleAIAgents($method, $pdo) {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT * FROM ai_agents");
            $agents = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($agents);
            break;
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            $stmt = $pdo->prepare("INSERT INTO ai_agents (name, description, use_case, pricing_smb, pricing_enterprise) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([$data['name'], $data['description'], $data['use_case'], $data['pricing_smb'] ?? null, $data['pricing_enterprise'] ?? null]);
            echo json_encode(['id' => $pdo->lastInsertId(), 'message' => 'AI Agent created']);
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
}

function handleProjects($method, $pdo) {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT * FROM projects");
            $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($projects);
            break;
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            $stmt = $pdo->prepare("INSERT INTO projects (name, category, description, image, type) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([$data['name'], $data['category'], $data['description'], $data['image'] ?? null, $data['type']]);
            echo json_encode(['id' => $pdo->lastInsertId(), 'message' => 'Project created']);
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
}

function handleUsers($method, $pdo) {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT id, name, email, role, created_at FROM users");
            $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($users);
            break;
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
            $stmt->execute([$data['name'], $data['email'], $hashedPassword, $data['role']]);
            echo json_encode(['id' => $pdo->lastInsertId(), 'message' => 'User created']);
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
}
?> 