// API Configuration for different environments
const API_CONFIG = {
    development: {
        baseURL: 'https://hopnug.mytrendyshop.net/backend-simple/index.php'
    },
    production: {
        // Update this with your Hostinger domain - adjust path based on your file structure
        baseURL: 'https://hopnug.mytrendyshop.net/backend-simple/index.php'
    }
};

// Get current environment
const isDevelopment = process.env.NODE_ENV === 'development';
const config = isDevelopment ? API_CONFIG.development : API_CONFIG.production;

export const API_BASE_URL = config.baseURL;

// API endpoints - adjusted for proper routing
export const API_ENDPOINTS = {
    services: `${API_BASE_URL}/services`,
    aiAgents: `${API_BASE_URL}/ai-agents`,
    projects: `${API_BASE_URL}/projects`,
    users: `${API_BASE_URL}/users`
};

export default API_CONFIG; 