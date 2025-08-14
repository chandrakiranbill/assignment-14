# Secure Site Project

## Setup
1. Install PHP, MySQL, and Composer
2. Create a database: `CREATE DATABASE secure_app;`
3. Create `users` and `notes` tables:
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    note TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```
4. Run `composer require vlucas/phpdotenv`
5. Start PHP server: `php -S localhost:8000 -t public`
