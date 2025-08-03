<?php
// Secure configuration loader
// This file loads environment variables from .env file

// Load environment variables from .env file if it exists
function loadEnv($path) {
    if (!file_exists($path)) {
        return false;
    }
    
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos($line, '#') === 0) continue; // Skip comments
        
        list($name, $value) = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);
        
        if (!array_key_exists($name, $_ENV)) {
            $_ENV[$name] = $value;
        }
    }
    return true;
}

// Try to load .env file
loadEnv(__DIR__ . '/.env');

// Database configuration - SECURE
define('DB_HOST', $_ENV['DB_HOST'] ?? 'localhost');
define('DB_NAME', $_ENV['DB_NAME'] ?? 'u369384845_hopnUg');
define('DB_USER', $_ENV['DB_USER'] ?? 'u369384845_hopn_Ug');
define('DB_PASS', $_ENV['DB_PASS'] ?? '');

// API settings
define('API_BASE_URL', 'https://hopnug.mytrendyshop.net/');
define('CORS_ORIGIN', '*');

// Security settings
define('ENABLE_HTTPS', true);
define('DEBUG_MODE', $_ENV['DEBUG_MODE'] ?? false);

// Email settings
define('SMTP_HOST', 'smtp.hostinger.com');
define('SMTP_PORT', 587);
define('SMTP_USER', $_ENV['SMTP_USER'] ?? '');
define('SMTP_PASS', $_ENV['SMTP_PASS'] ?? '');

// Application settings
define('APP_NAME', 'Hopn_ug');
define('APP_VERSION', '1.0.0');
define('TIMEZONE', 'Europe/Berlin');

// Set timezone
date_default_timezone_set(TIMEZONE);

// Error reporting
if (DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}
?> 