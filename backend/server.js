const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
const path = require('path');
app.use(express.static(path.join(__dirname, "../frontend")));


const PORT = 5000;

// Serve index.html for the root
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, '../frontend/index.html'));
// });

app.get('/', (req, res) => {
  res.sendFile('C:\\Coding\\github-issue-tracker\\frontend\\index.html');
});

// working
// app.get('/issues', async (req, res) => {
//   try {
//     const response = await axios.get(
//       `https://api.github.com/repos/${process.env.GITHUB_USERNAME}/${process.env.REPO_NAME}/issues?state=all`,
//       {
//         headers: {
//           Authorization: `token ${process.env.GITHUB_TOKEN}`,
//         },
//       }
//     );
//     res.json(response.data);
//   } catch (error) {
//     console.error(error.response?.data || error.message);
//     res.status(500).json({ error: 'Failed to fetch issues' });
//   }
// });

app.get('/issues', async (req, res) => {
  try {
    const perPage = 100; // max per page
    let page = 1;
    let allIssues = [];
    let hasMore = true;

    while (hasMore) {
      const response = await axios.get(
        `https://api.github.com/repos/${process.env.GITHUB_USERNAME}/${process.env.REPO_NAME}/issues`, 
        {
          headers: { Authorization: `token ${process.env.GITHUB_TOKEN}` },
          params: {
            state: 'all',
            per_page: perPage,
            page: page
          }
        }
      );

      // Filter out pull requests
      const issues = response.data.filter(issue => !issue.pull_request);

      allIssues = allIssues.concat(issues);

      if (response.data.length < perPage) {
        hasMore = false;
      } else {
        page++;
      }
    }

    res.json(allIssues);

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch issues' });
  }
});



// Create a new GitHub issue
app.post('/issues', async (req, res) => {
  const { title, body, labels } = req.body;  // Data will come from Postman

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  try {
    const response = await axios.post(
      `https://api.github.com/repos/${process.env.GITHUB_USERNAME}/${process.env.REPO_NAME}/issues`,
      {
        title,
        body,
        labels,
      },
      {
        headers: {
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
          'Content-Type': 'application/json'
        },
      }
    );
    res.json(response.data); // Return the created issue details
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to create issue' });
  }
});

// Update or close an existing GitHub issue
app.patch('/issues/:issue_number', async (req, res) => {
  const { issue_number } = req.params;       // URL parameter (which issue to update)
  const { title, body, state } = req.body;   // Data to update (comes from request body)

  try {
    const response = await axios.patch(
      `https://api.github.com/repos/${process.env.GITHUB_USERNAME}/${process.env.REPO_NAME}/issues/${issue_number}`,
      {
        title,   // optional
        body,    // optional
        state    // "open" or "closed"
      },
      {
        headers: {
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data); // Send updated issue back as response
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to update issue' });
  }
});


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
