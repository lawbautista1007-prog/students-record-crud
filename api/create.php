<?php
// Member 2: Create feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$in = getJsonInput();

if (!is_string($in['name'] ?? '') || !is_string($in['course'] ?? '')) {
    respond(['success' => false, 'message' => 'Name and course must be text'], 400);
}

$name = trim($in['name'] ?? '');
$course = trim($in['course'] ?? '');
$year = filter_var($in['year_level'] ?? null, FILTER_VALIDATE_INT);

if ($name === '' || $course === '' || $year === false || $year === null) {
    respond(['success' => false, 'message' => 'Name, course and year level are required'], 400);
}
if (mb_strlen($name) > 100 || mb_strlen($course) > 50 || $year < 1 || $year > 5) {
    respond(['success' => false, 'message' => 'Invalid input (year level must be 1-5)'], 400);
}

$year = filter_var($in['year_level'] ?? null, FILTER_VALIDATE_INT);

if ($name === '' || $course === '' || $year === false || $year === null) {
    respond(['success' => false, 'message' => 'Name, course and year level are required'], 400);
}
if (mb_strlen($name) > 100 || mb_strlen($course) > 50 || $year < 1 || $year > 5) {
    respond(['success' => false, 'message' => 'Invalid input (year level must be 1-5)'], 400);
}

try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (:name, :course, :year)');
    $stmt->execute([':name' => $name, ':course' => $course, ':year' => $year]);
    respond(['success' => true, 'message' => 'Student added', 'id' => (int)$pdo->lastInsertId()], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to add student'], 500);
}


