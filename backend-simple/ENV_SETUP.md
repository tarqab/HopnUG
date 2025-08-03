# 🔧 How to Set Up Your .env File

## Step 1: Create the .env File

1. **Rename the template file**:

   ```bash
   # In your backend-simple folder, rename:
   env-file.txt → .env
   ```

2. **Or create manually**:
   - Create a new file named `.env` (with the dot)
   - Copy the contents from `env-file.txt`

## Step 2: Fill in Your Database Credentials

Edit the `.env` file and update these lines with your actual Hostinger credentials:

```env
# Your Hostinger database settings
DB_HOST=localhost
DB_NAME=u369384845_hopnUg
DB_USER=u369384845_hopn_Ug
DB_PASS=123456789Tt!#  # Your actual password here
```

## Step 3: Update Your PHP Files

Change all your PHP files to use the secure configuration:

```php
// Replace this line in all PHP files:
require_once 'config.php';

// With this:
require_once 'config-secure.php';
```

## Step 4: Test Your Setup

1. **Test database connection**:

   - Visit: `https://hopnug.mytrendyshop.net/backend-simple/api-status.php`
   - Should show success message

2. **Test API endpoints**:
   - Visit: `https://hopnug.mytrendyshop.net/backend-simple/index.php/services`
   - Should return JSON data

## 📁 File Structure After Setup

```
backend-simple/
├── .env                    ← Your database credentials (SECURE)
├── config-secure.php      ← Secure configuration loader
├── index.php              ← Main API file
├── database.sql           ← Database structure
└── ... (other files)
```

## 🔒 Security Benefits

✅ **No hardcoded passwords** in your code
✅ **Safe for Git** - .env files are ignored
✅ **Professional setup** for project submission
✅ **Easy to deploy** in different environments

## 🚨 Important Notes

1. **Never commit .env file** to version control
2. **Keep .env file secure** - it contains your passwords
3. **Use different passwords** for development and production
4. **Backup your credentials** safely

## 🐛 Troubleshooting

If you get database connection errors:

1. **Check your credentials** in the .env file
2. **Verify database exists** in Hostinger control panel
3. **Test connection** with `api-status.php`
4. **Check file permissions** on .env file

## 📋 For Project Submission

Include these files:

- ✅ `env-file.txt` (template)
- ✅ `config-secure.php` (secure config)
- ✅ `ENV_SETUP.md` (this guide)
- ✅ `SECURITY_GUIDE.md` (security best practices)

**Your project is now secure and ready for submission!** 🎉
