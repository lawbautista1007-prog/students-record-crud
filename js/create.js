// Member 2 - Create feature
function validateStudent(student) {
  if (!student.name || !student.course) return "Name and course are required.";
  if (
    !Number.isInteger(student.year_level) ||
    student.year_level < 1 ||
    student.year_level > 5
  ) {
    return "Year level must be a number from 1 to 5.";
  }
  return null; // valid
}
