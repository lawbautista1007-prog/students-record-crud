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

  if (!payload.name || !payload.course) {
    alert("Name and course are required.");
    return;
  }
  if (!Number.isInteger(payload.year_level) || payload.year_level < 1 || payload.year_level > 5) {
    alert("Year level must be 1 to 5.");
    return;
  }

  const saveBtn = document.getElementById("save-btn");
  saveBtn.disabled = true;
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
  } finally {
    saveBtn.disabled = false;
  }
});