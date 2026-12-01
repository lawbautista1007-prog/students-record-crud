// Member 3 - Read feature
const tbody = document.querySelector("#student-table tbody");
const searchInput = document.getElementById("search");

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML.replace(/"/g, "&quot;");
}

function showMessage(text) {
  tbody.innerHTML = `<tr><td colspan="4" class="empty">${escapeHtml(text)}</td></tr>`;
}

function renderStudents(students, term) {
  if (students.length === 0) {
    showMessage(term ? `No students match "${term}".` : "No students yet.");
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

// Only the latest request may update the table (avoids old results showing up late).
let latestRequest = 0;

async function loadStudents() {
  const term = searchInput.value.trim();
  const endpoint = "read.php" + (term ? "?search=" + encodeURIComponent(term) : "");
  const requestId = ++latestRequest;
  showMessage("Loading...");
  try {
    const result = await apiRequest(endpoint);
    if (requestId !== latestRequest) return;
    if (result.success) {
      renderStudents(result.data, term);
    } else {
      showMessage(result.message || "Error");
    }
  } catch (err) {
    if (requestId !== latestRequest) return;
    showMessage("Could not reach the server.");
  }
}

let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadStudents, 250);
});

loadStudents();