<?php
require 'config.php';
if (!isset($_SESSION['user_id'])) {
    die('Not authenticated');
}

$stmt = $pdo->prepare("SELECT id, username FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
echo json_encode($stmt->fetch(PDO::FETCH_ASSOC));
?>
