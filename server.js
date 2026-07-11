const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = 'submissions.json';
const ADMIN_KEY = 'wiam2026'; // change this to your own secret word

function readSubmissions() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeSubmissions(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
}

app.post('/api/submit', (req, res) => {
  const { fullName, speciality, bacYear } = req.body;

  const submissions = readSubmissions();

  submissions.push({
    fullName,
    speciality,
    bacYear,
    submittedAt: new Date().toISOString(),
  });

  writeSubmissions(submissions);

  console.log('Saved:', fullName);
  res.json({ message: 'Got it, thanks!' });
});

app.get('/api/submissions', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  const submissions = readSubmissions();
  res.json(submissions);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});