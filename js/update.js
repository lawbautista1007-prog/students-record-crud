
// Member 4 - Update feature

const form = document.getElementById("student-form");
const idInput = document.getElementById("student-id");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");

// Reset form to Add Student mode
function resetFormMode() {
    form.reset();
    idInput.value = "";

    saveBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Handle Edit button clicks
document.querySelector("#student-table tbody").addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="edit"]');

    if (!btn) return;

    idInput.value = btn.dataset.id;
    document.getElementById("name").value = btn.dataset.name;
    document.getElementById("course").value = btn.dataset.course;
    document.getElementById("year").value = btn.dataset.year;

    saveBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    document.getElementById("name").focus();
});

// Cancel update
cancelBtn.addEventListener("click", resetFormMode);

// Handle form submission
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Let create.js handle new student submissions
    if (!idInput.value) return;

    const payload = {
        id: parseInt(idInput.value, 10),
        name: document.getElementById("name").value.trim(),
        course: document.getElementById("course").value.trim(),
        year_level: parseInt(document.getElementById("year").value, 10)
    };

    // Validate required fields
    if (!payload.name || !payload.course) {
        alert("Name and course are required.");
        return;
    }

    // Validate year level
    if (
        isNaN(payload.year_level) ||
        payload.year_level < 1 ||
        payload.year_level > 5
    ) {
        alert("Year level must be between 1 and 5.");
        return;
    }

    try {
        const result = await apiRequest("update.php", "PUT", payload);

        if (result.success) {
            alert("Student updated successfully.");

            resetFormMode();

            if (typeof loadStudents === "function") {
                loadStudents();
            }
        } else {
            alert(result.message || "Could not update student.");
        }

    } catch (err) {
        console.error("Update error:", err);
        alert("Network error while updating student.");
    }
});
