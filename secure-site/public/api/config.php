<?php
// Database configuration
$host = 'localhost';
$db   = 'secure_site';
$user = 'root'; // default XAMPP username
$pass = '';     // default XAMPP password is empty
$charset = 'utf8mb4';

// Create a new PDO connection
try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=$charset",
        $user,
        $pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
