
// Member 5 - Delete feature

document.querySelector("#student-table tbody").addEventListener("click", async (e) => {
    const btn = e.target.closest('[data-action="delete"]');

    if (!btn) return;

    // Confirm deletion
    if (!confirm(`Are you sure you want to delete ${btn.dataset.name}?`)) {
        return;
    }

    const studentId = btn.dataset.id;

    try {
        const result = await apiRequest("delete.php", "DELETE", {
            id: parseInt(studentId, 10)
        });

        if (result.success) {
            alert("Student deleted successfully.");

            // Reset form if the deleted student was being edited
            if (document.getElementById("student-id").value === studentId) {
                document.getElementById("cancel-btn").click();
            }

            // Reload student records
            if (typeof loadStudents === "function") {
                loadStudents();
            }

        } else {
            alert(result.message || "Could not delete student.");
        }

    } catch (err) {
        console.error("Delete error:", err);
        alert("Network error while deleting student.");
    }
});
