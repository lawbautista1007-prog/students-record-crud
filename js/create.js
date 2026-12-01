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

document
  .getElementById("student-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    // If a student is being edited, update.js handles the submit instead.
    if (document.getElementById("student-id").value) return;

    const payload = {
      name: document.getElementById("name").value.trim(),
      course: document.getElementById("course").value.trim(),
      year_level: parseInt(document.getElementById("year").value, 10),
    };

    const error = validateStudent(payload);
    if (error) {
      alert(error);
      return;
    }

    try {
      const result = await apiRequest("create.php", "POST", payload);
      if (result.success) {
        e.target.reset();
        if (typeof loadStudents === "function") loadStudents();
      } else {
        alert(result.message || "Could not add student.");
      }
    } catch (err) {
      alert("Network error while adding student.");
    }
  });
  if (!Number.isInteger(student.year_level) || student.year_level < 1 || student.year_level > 5) {
    return "Year level must be a number from 1 to 5.";
  }
  return null; // valid


