# Hostinger Deployment Guide

## Step 1: Upload Backend Files

1. **Upload to Hostinger File Manager:**

   - Go to your Hostinger control panel
   - Navigate to File Manager
   - Upload the entire `backend-simple` folder to `public_html`
   - Or create a subdirectory like `public_html/api` and upload there

2. **File Structure on Hostinger:**
   ```
   public_html/
   ├── backend-simple/
   │   ├── index.php
   │   ├── config.php
   │   ├── .htaccess
   │   ├── setup.php
   │   ├── db-test.php
   │   ├── api-status.php
   │   └── test-api.php
   ```

## Step 2: Setup Database

1. **Create Database on Hostinger:**

   - Go to Hostinger control panel → Databases → MySQL
   - Create a new database (e.g., `u369384845_hopnUg`)
   - Create a database user with full privileges
   - Update `config.php` with your actual credentials

2. **Run Database Setup:**
   - Visit: `https://hopnug.mytrendyshop.net/backend-simple/setup.php`
   - This will create all required tables

## Step 3: Test API Endpoints

Visit these URLs to test your setup:

1. **API Status**: `https://hopnug.mytrendyshop.net/backend-simple/api-status.php`
2. **Database Test**: `https://hopnug.mytrendyshop.net/backend-simple/db-test.php`
3. **API Test**: `https://hopnug.mytrendyshop.net/backend-simple/test-api.php`
4. **Services Endpoint**: `https://hopnug.mytrendyshop.net/backend-simple/index.php/services`

## Step 4: Deploy Frontend

### Option A: Netlify (Recommended)

1. Upload the `frontend/build` folder to Netlify
2. Set environment variable: `NODE_ENV=production`

### Option B: Hostinger Static Hosting

1. Upload the `frontend/build` folder contents to `public_html`
2. Create a `.htaccess` file for React Router:

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Step 5: Update API Configuration

If your backend is in a subdirectory, update `frontend/src/config/api.js`:

```javascript
production: {
  baseURL: "https://hopnug.mytrendyshop.net/backend-simple/index.php";
}
```

## Troubleshooting

### Common Issues:

1. **404 Errors:**

   - Check file paths in Hostinger File Manager
   - Verify `.htaccess` file is uploaded
   - Test direct access to PHP files

2. **Database Connection Errors:**

   - Verify database credentials in `config.php`
   - Check if database exists in Hostinger control panel
   - Run `db-test.php` to diagnose

3. **CORS Errors:**

   - Ensure `.htaccess` has proper CORS headers
   - Check if SSL certificate is valid

4. **API Not Found:**
   - Test individual endpoints directly
   - Check browser console for exact error URLs
   - Verify API_BASE_URL in frontend config

### Testing Commands:

```bash
# Test API endpoints
curl https://hopnug.mytrendyshop.net/backend-simple/api-status.php
curl https://hopnug.mytrendyshop.net/backend-simple/index.php/services
```

## Environment Variables

Make sure your frontend is built with production environment:

```bash
cd frontend
npm run build
```

The build will automatically use production API URLs.
