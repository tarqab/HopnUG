<?php
// Database configuration for Hostinger
// SECURE: Use environment variables or .env file instead of hardcoded credentials

// Database settings - Use environment variables for security
define('DB_HOST', $_ENV['DB_HOST'] ?? 'localhost');  // Usually 'localhost' for Hostinger
define('DB_NAME', $_ENV['DB_NAME'] ?? 'u369384845_hopnUg');  // Your Hostinger database name
define('DB_USER', $_ENV['DB_USER'] ?? 'u369384845_hopn_Ug');  // Your Hostinger database username
define('DB_PASS', $_ENV['DB_PASS'] ?? '');  // Set via environment variable for security

// API settings
define('API_BASE_URL', 'https://hopnug.mytrendyshop.net/');  // Your Hostinger domain
define('CORS_ORIGIN', '*');  // Allow all origins for development

// Security settings
define('ENABLE_HTTPS', true);  // Enable HTTPS for production
define('DEBUG_MODE', false);  // Set to false for production

// Email settings (optional)
define('SMTP_HOST', 'smtp.hostinger.com');
define('SMTP_PORT', 587);
define('SMTP_USER', $_ENV['SMTP_USER'] ?? 'your-email@your-domain.com');
define('SMTP_PASS', $_ENV['SMTP_PASS'] ?? '');

// Application settings
define('APP_NAME', 'Hopn_ug');
define('APP_VERSION', '1.0.0');
define('TIMEZONE', 'Europe/Berlin');

// Set timezone
date_default_timezone_set(TIMEZONE);

// Error reporting (disable in production)
if (DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}
?> 