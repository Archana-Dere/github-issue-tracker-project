let currentEdit = null;
let currentFilter = 'all';

const issueList = document.getElementById("issue-list");
const editModal = document.getElementById("edit-modal");
const editTitle = document.getElementById("edit-title");
const editBody = document.getElementById("edit-body");

async function loadIssues(filter = 'all', keyword = '') {
  currentFilter = filter;
  issueList.innerHTML = `<li class="col-span-full text-center text-gray-500">Loading...</li>`;
  
  const res = await fetch("/issues");
  let issues = await res.json();

  // Apply filter
  // Apply filter
if (filter === 'open') issues = issues.filter(i => i.state.toLowerCase() === 'open');
else if (filter === 'closed') issues = issues.filter(i => i.state.toLowerCase() === 'closed');

  // Apply search
  if (keyword) {
    issues = issues.filter(i => i.title.toLowerCase().includes(keyword.toLowerCase()));
  }

  if (issues.length === 0) {
    issueList.innerHTML = `<li class="col-span-full text-center text-gray-500">No issues found</li>`;
    return;
  }

  issueList.innerHTML = issues.map(issue => `
    <li class="issue-card p-4 bg-white rounded shadow">
      <div class="flex justify-between items-center mb-2">
        <strong>#${issue.number}</strong>
        <span class="${issue.state === 'open' ? 'text-green-600' : 'text-red-600'} font-semibold">${issue.state}</span>
      </div>
      <p class="mb-2">${issue.title}</p>
      <div class="flex gap-2">
        <button onclick="closeIssue(${issue.number})" class="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm">Close</button>
        <button onclick="openEditModal(${issue.number}, '${issue.title.replace(/'/g, "\\'")}', '${(issue.body||'').replace(/'/g, "\\'")}')" class="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm">Edit</button>
      </div>
    </li>
  `).join("");
}

// Create new issue
async function createIssue() {
  const title = document.getElementById("issue-title").value;
  const body = document.getElementById("issue-body").value;
  if (!title) return alert("Title is required");

  await fetch("/issues", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body })
  });

  document.getElementById("issue-title").value = '';
  document.getElementById("issue-body").value = '';
  loadIssues(currentFilter);
}

// Close issue
async function closeIssue(number) {
  await fetch(`/issues/${number}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ state: "closed" })
  });
  loadIssues(currentFilter);
}

// Edit issue modal
function openEditModal(number, title, body) {
  currentEdit = number;
  editTitle.value = title;
  editBody.value = body;
  editModal.classList.remove('hidden');
}

function closeModal() {
  editModal.classList.add('hidden');
}

// Save edited issue
async function saveEdit() {
  const title = editTitle.value;
  const body = editBody.value;

  await fetch(`/issues/${currentEdit}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body })
  });

  function setActiveFilter(filter) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('ring-2', 'ring-blue-500'));
  if(filter === 'all') document.querySelector('.filter-btn:nth-child(1)').classList.add('ring-2', 'ring-blue-500');
  else if(filter === 'open') document.querySelector('.filter-btn:nth-child(2)').classList.add('ring-2', 'ring-blue-500');
  else if(filter === 'closed') document.querySelector('.filter-btn:nth-child(3)').classList.add('ring-2', 'ring-blue-500');
}


  closeModal();
  loadIssues(currentFilter);
  setActiveFilter(filter);
}

// Load issues on page start
loadIssues();
