<?php
// API Status Checker for Hostinger
require_once 'config-secure.php';
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

echo json_encode([
    'status' => 'success',
    'message' => 'API is accessible on Hostinger!',
    'server' => $_SERVER['HTTP_HOST'],
    'timestamp' => date('Y-m-d H:i:s'),
    'php_version' => PHP_VERSION,
    'available_endpoints' => [
        '/services',
        '/ai-agents',
        '/projects', 
        '/users'
    ],
    'test_urls' => [
        'database_test' => $_SERVER['REQUEST_SCHEME'] . '://' . $_SERVER['HTTP_HOST'] . dirname($_SERVER['REQUEST_URI']) . '/db-test.php',
        'api_test' => $_SERVER['REQUEST_SCHEME'] . '://' . $_SERVER['HTTP_HOST'] . dirname($_SERVER['REQUEST_URI']) . '/test-api.php'
    ]
]);
?> 