# GitHub Issue Tracker

A mini project to manage GitHub issues using the GitHub REST API.  
Built with **Node.js**, **Express**, **Axios**, **Tailwind CSS**, and vanilla JavaScript.

---

## Features

- List all GitHub issues (Open / Closed / All)  
- Create new issues  
- Edit and close issues  
- Search and filter issues  
- Responsive and interactive UI  

---

## Folder structure

github-issue-tracker/
├─ backend/
│  └─ server.js
├─ frontend/
│  ├─ index.html
│  ├─ script.js
│  └─ style.css
├─ .gitignore
├─ package.json
└─ README.md


## Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/Archana-Dere/github-issue-tracker.git
cd github-issue-tracker

2. **Create .env file**
GITHUB_USERNAME=your-github-username
GITHUB_TOKEN=your-personal-access-token
REPO_NAME=your-repo-name

Note: ⚠️ Do not commit your .env file — it contains sensitive information.
Make sure .env is included in .gitignore.

3. Install dependencies

npm install


4. Run the server

node server.js


5. Open the app in your browser:

http://localhost:5000



