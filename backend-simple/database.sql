
-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'team') DEFAULT 'team',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create ai_agents table
CREATE TABLE IF NOT EXISTS ai_agents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    use_case VARCHAR(255) NOT NULL,
    pricing_smb DECIMAL(10,2),
    pricing_enterprise DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255),
    type VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for services
INSERT INTO services (title, description, icon) VALUES
('Web Development', 'Custom web applications built with modern technologies', 'fas fa-code'),
('Mobile Development', 'Native and cross-platform mobile applications', 'fas fa-mobile-alt'),
('AI Integration', 'Intelligent solutions powered by artificial intelligence', 'fas fa-robot'),
('Cloud Solutions', 'Scalable cloud infrastructure and deployment', 'fas fa-cloud');

-- Insert sample data for ai_agents
INSERT INTO ai_agents (name, description, use_case, pricing_smb, pricing_enterprise) VALUES
('Customer Support Bot', '24/7 customer support automation', 'Customer Service', 99.00, 299.00),
('Data Analysis Agent', 'Advanced data processing and insights', 'Analytics', 149.00, 499.00),
('Content Generator', 'AI-powered content creation', 'Marketing', 79.00, 199.00),
('Process Automation', 'Workflow automation and optimization', 'Operations', 199.00, 599.00);

-- Insert sample data for projects
INSERT INTO projects (name, category, description, image, type) VALUES
('E-commerce Platform', 'Web Development', 'Full-featured online shopping platform', 'project1.jpg', 'Commercial'),
('Healthcare App', 'Mobile Development', 'Patient management system', 'project2.jpg', 'Healthcare'),
('AI Chatbot', 'AI Integration', 'Intelligent customer service bot', 'project3.jpg', 'AI'),
('Cloud Migration', 'Cloud Solutions', 'Legacy system modernization', 'project4.jpg', 'Infrastructure');

-- Insert sample admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@hopn-ug.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'); 