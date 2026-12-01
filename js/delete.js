// Member 5 - Delete feature
document.querySelector("#student-table tbody").addEventListener("click", async (e) => {
  const btn = e.target.closest('[data-action="delete"]');
  if (!btn) return;
  if (!confirm(`Delete ${btn.dataset.name}?`)) return;

  try {
    const result = await apiRequest("delete.php", "DELETE", { id: parseInt(btn.dataset.id, 10) });
    if (result.success) {
      // If the deleted student was being edited, reset the form.
      if (document.getElementById("student-id").value === btn.dataset.id) {
        document.getElementById("cancel-btn").click();
      }
      if (typeof loadStudents === "function") loadStudents();
    } else {
      alert(result.message || "Could not delete student.");
    }
  } catch (err) {
    alert("Network error while deleting student.");
  }
});
