<?php
// Member 5: Delete feature
require_once '../config/db.php';

if (!in_array($_SERVER['REQUEST_METHOD'], ['DELETE', 'POST'], true)) {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$in = getJsonInput();
$id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT);
if (!$id) {
    respond(['success' => false, 'message' => 'A valid ID is required'], 400);
}

try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = :id');
    $stmt->execute([':id' => $id]);
    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }
    respond(['success' => true, 'message' => 'Student deleted']);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to delete student'], 500);
}
