<?php
// Member 2: Create feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$in = getJsonInput();
$name = trim($in['name'] ?? '');
$course = trim($in['course'] ?? '');
$year = (int)($in['year_level'] ?? 0);

try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (:name, :course, :year)');
    $stmt->execute([':name' => $name, ':course' => $course, ':year' => $year]);
    respond(['success' => true, 'message' => 'Student added', 'id' => (int)$pdo->lastInsertId()], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to add student'], 500);
}