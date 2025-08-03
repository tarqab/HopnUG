# Simple PHP Backend for Hopn_ug

This is a lightweight PHP backend that works without Laravel framework.

## Quick Setup

### 1. Install XAMPP or similar

- Download XAMPP: https://www.apachefriends.org/download.html
- Install and start Apache and MySQL services

### 2. Set up Database

1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Create a new database called `hopn_ug_backend`
3. Import the `database.sql` file or run the SQL commands

### 3. Configure Database

Edit `config.php` with your database credentials:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'hopn_ug_backend');
define('DB_USER', 'root');
define('DB_PASS', '');
```

### 4. Test the API

The API will be available at: `http://localhost/backend-simple/index.php`

## API Endpoints

### Services

- `GET /api/services` - Get all services
- `POST /api/services` - Create new service

### AI Agents

- `GET /api/ai-agents` - Get all AI agents
- `POST /api/ai-agents` - Create new AI agent

### Projects

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project

### Users

- `GET /api/users` - Get all users
- `POST /api/users` - Create new user

## Sample Data

The database comes with sample data:

- 4 services (Web Development, Mobile Development, AI Integration, Cloud Solutions)
- 4 AI agents (Customer Support Bot, Data Analysis Agent, Content Generator, Process Automation)
- 4 projects (E-commerce Platform, Healthcare App, AI Chatbot, Cloud Migration)
- 1 admin user (email: admin@hopn-ug.com, password: admin123)

## Features

- ✅ CORS enabled for frontend integration
- ✅ JSON API responses
- ✅ Prepared statements for security
- ✅ Password hashing
- ✅ Sample data included
- ✅ Works with any PHP server (XAMPP, WAMP, etc.)

## Deployment

This simple backend works on any free PHP hosting:

- InfinityFree.net
- 000WebHost.com
- Render.com (with PHP)
- Any shared hosting with PHP support

Just upload the files and import the database!
