<?php
session_start();
require 'config.php';

if (!isset($_SESSION['user_id'])) {
    die('Not authenticated');
}

$note = trim($_POST['note'] ?? '');
if (empty($note)) {
    die('Note cannot be empty.');
}

try {
    $stmt = $pdo->prepare("INSERT INTO notes (user_id, content) VALUES (?, ?)");
    $stmt->execute([$_SESSION['user_id'], $note]);
    echo 'Note saved successfully';
} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}
