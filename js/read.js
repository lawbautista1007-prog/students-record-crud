// Member 3 - Read feature
const tbody = document.querySelector("#student-table tbody");
const searchInput = document.getElementById("search");

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML.replace(/"/g, "&quot;");
}

function renderStudents(students) {
  if (students.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">No students found.</td></tr>';
    return;
  }
  tbody.innerHTML = students.map((s) => `
    <tr>
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.course)}</td>
      <td>${escapeHtml(s.year_level)}</td>
      <td class="actions">
        <button type="button" class="edit-btn" data-action="edit"
          data-id="${s.id}" data-name="${escapeHtml(s.name)}"
          data-course="${escapeHtml(s.course)}" data-year="${s.year_level}">Edit</button>
        <button type="button" class="delete-btn" data-action="delete"
          data-id="${s.id}" data-name="${escapeHtml(s.name)}">Delete</button>
      </td>
    </tr>`).join("");
}

async function loadStudents() {
  const term = searchInput.value.trim();
  const endpoint = "read.php" + (term ? "?search=" + encodeURIComponent(term) : "");
  try {
    const result = await apiRequest(endpoint);
    if (result.success) {
      renderStudents(result.data);
    } else {
      tbody.innerHTML = `<tr><td colspan="4" class="empty">${escapeHtml(result.message || "Error")}</td></tr>`;
    }
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty">Could not reach the server.</td></tr>';
  }
}

let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadStudents, 250);
});

loadStudents();
