// Member 2 - Create feature
document.getElementById("student-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  // If a student is being edited, update.js handles the submit instead.
  if (document.getElementById("student-id").value) return;

  const payload = {
    name: document.getElementById("name").value.trim(),
    course: document.getElementById("course").value.trim(),
    year_level: parseInt(document.getElementById("year").value, 10),
  };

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
