
// Member 5 - Delete feature

const studentTableBody = document.querySelector("#student-table tbody");

studentTableBody.addEventListener("click", async (e) => {
    const btn = e.target.closest('[data-action="delete"]');

    if (!btn) return;

    const studentId = btn.dataset.id;
    const studentName = btn.dataset.name;

    // Confirm deletion
    if (!confirm(`Are you sure you want to delete ${studentName}?`)) {
        return;
    }

    try {
        const result = await apiRequest("delete.php", "DELETE", {
            id: parseInt(studentId, 10)
        });

        if (result.success) {
            // Reset form if deleted student is currently being edited
            const idInput = document.getElementById("student-id");

            if (idInput.value === studentId) {
                document.getElementById("cancel-btn").click();
            }

            alert(result.message || "Student deleted successfully.");

            // Reload student records
            if (typeof loadStudents === "function") {
                await loadStudents();
            }

        } else {
            alert(result.message || "Could not delete student.");
        }

    } catch (err) {
        console.error("Delete error:", err);
        alert("Network error while deleting student.");
    }
});
