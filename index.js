const express = require('express');
const app = express();
app.use(express.json());

let latestJobId = null;  // Stores the last sent JobId (resets if server restarts/sleeps)

app.post('/send-jobid', (req, res) => {
  const { jobId, secret } = req.body;
  if (secret !== 'mysecretpass123') {  // ← Change this to your own password!
    return res.status(403).json({ error: 'Wrong secret key' });
  }
  if (jobId) {
    latestJobId = jobId;
    console.log('Saved JobId:', jobId);
    res.json({ success: true });
  } else {
    res.status(400).json({ error: 'Missing jobId' });
  }
});

app.get('/get-jobid', (req, res) => {
  res.json({ jobId: latestJobId });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
