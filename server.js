const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const ADMIN_KEY = process.env.ADMIN_KEY || 'wiam2026';
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzOPGAkPT0MeG_pYORnsHbbEuyRiHRkmJs7d-VRIZfnmSBjyusE_ZG0o4lguDo_nkSqIg/exec';

app.post('/api/submit', async (req, res) => {
  const { fullName, speciality, currentLevel, phoneNumber } = req.body;

const entry = {
  fullName,
  speciality,
  currentLevel,
  phoneNumber,
  submittedAt: new Date().toISOString(),
};

  try {
    await fetch(SHEET_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });

    console.log('Saved to Google Sheet:', fullName);
    res.json({ message: 'Got it, thanks!' });
  } catch (err) {
    console.error('Failed to save to Google Sheet:', err);
    res.status(500).json({ message: 'حدث خطأ أثناء الحفظ' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});