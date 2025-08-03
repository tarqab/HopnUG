<?php
// Test file to verify .env configuration is working
require_once 'config-secure.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

echo json_encode([
    'status' => 'success',
    'message' => 'Environment configuration loaded successfully!',
    'database_config' => [
        'host' => DB_HOST,
        'database' => DB_NAME,
        'username' => DB_USER,
        'password_set' => !empty(DB_PASS) ? 'Yes' : 'No'
    ],
    'timestamp' => date('Y-m-d H:i:s'),
    'instructions' => [
        '1. If you see this message, your .env file is working',
        '2. Check that password_set shows "Yes"',
        '3. Test database connection with setup.php'
    ]
]);
?> 