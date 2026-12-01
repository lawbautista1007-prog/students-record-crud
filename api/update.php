
<?php
// Member 4: Update feature
require_once '../config/db.php';

// Allow only PUT and POST requests
if (!in_array($_SERVER['REQUEST_METHOD'], ['PUT', 'POST'], true)) {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get JSON input
$in = getJsonInput();

$id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT);
$name = trim($in['name'] ?? '');
$course = trim($in['course'] ?? '');
$year = filter_var($in['year_level'] ?? null, FILTER_VALIDATE_INT);

// Validate required fields
if ($id === false || $id === null || $id < 1 ||
    $name === '' || $course === '' ||
    $year === false || $year === null) {

    respond([
        'success' => false,
        'message' => 'ID, name, course and year level are required'
    ], 400);
}

// Validate input lengths and year level
if (mb_strlen($name) > 100 ||
    mb_strlen($course) > 50 ||
    $year < 1 || $year > 5) {

    respond([
        'success' => false,
        'message' => 'Invalid input. Year level must be between 1 and 5.'
    ], 400);
}

try {
    // Check if student exists
    $check = $pdo->prepare(
        'SELECT id FROM students WHERE id = :id'
    );

    $check->execute([':id' => $id]);

    if (!$check->fetch()) {
        respond([
            'success' => false,
            'message' => 'Student not found'
        ], 404);
    }

    // Update student record
    $stmt = $pdo->prepare(
        'UPDATE students
         SET name = :name,
             course = :course,
             year_level = :year
         WHERE id = :id'
    );

    $stmt->execute([
        ':name' => $name,
        ':course' => $course,
        ':year' => $year,
        ':id' => $id
    ]);

    respond([
        'success' => true,
        'message' => 'Student updated successfully'
    ]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to update student'
    ], 500);
}
