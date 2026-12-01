<?php
// Member 3: Read feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$search = $_GET['search'] ?? '';
if (!is_string($search)) {
    respond(['success' => false, 'message' => 'Search must be text'], 400);
}
$search = mb_substr(trim($search), 0, 100);

try {
    if ($search !== '') {
        // Escape % and _ so they are searched as normal characters.
        $like = '%' . addcslashes($search, '%_\\') . '%';
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level FROM students
             WHERE name LIKE :s1 OR course LIKE :s2 ORDER BY id DESC'
        );
        $stmt->execute([':s1' => $like, ':s2' => $like]);
    } else {
        $stmt = $pdo->query('SELECT id, name, course, year_level FROM students ORDER BY id DESC');
    }

    // Make sure id and year_level are numbers in the JSON.
    $students = array_map(function ($row) {
        $row['id'] = (int)$row['id'];
        $row['year_level'] = (int)$row['year_level'];
        return $row;
    }, $stmt->fetchAll());

    respond(['success' => true, 'data' => $students]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to load students'], 500);
}