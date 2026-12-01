<?php
// Member 3: Read feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$search = trim($_GET['search'] ?? '');

try {
    if ($search !== '') {
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level FROM students
             WHERE name LIKE :s1 OR course LIKE :s2 ORDER BY id DESC'
        );
        $like = '%' . $search . '%';
        $stmt->execute([':s1' => $like, ':s2' => $like]);
    } else {
        $stmt = $pdo->query('SELECT id, name, course, year_level FROM students ORDER BY id DESC');
    }
    respond(['success' => true, 'data' => $stmt->fetchAll()]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to load students'], 500);
}
