import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import emailService from './emailService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Load brokers database
const brokersPath = path.join(__dirname, 'brokers.json');
let brokers = [];
try {
  const data = fs.readFileSync(brokersPath, 'utf8');
  brokers = JSON.parse(data);
} catch (err) {
  console.error('Error reading brokers DB:', err);
}

// Routes
app.get('/api/brokers', (req, res) => {
  res.json(brokers);
});

app.post('/api/request-removal', async (req, res) => {
  const { profileData, brokerIds } = req.body;
  
  if (!profileData || !brokerIds || !Array.isArray(brokerIds)) {
    return res.status(400).json({ error: 'Invalid request payload' });
  }

  const results = [];
  
  for (const id of brokerIds) {
    const broker = brokers.find(b => b.id === id);
    if (!broker) continue;

    if (broker.requiredMethod === 'Email') {
      try {
        const result = await emailService.sendRemovalRequest(broker, profileData);
        results.push({ brokerId: id, status: 'sent', result });
      } catch (error) {
        results.push({ brokerId: id, status: 'failed', error: error.message });
      }
    } else {
      // Form-based automation will be handled here in the future
      results.push({ brokerId: id, status: 'manual_action_required', message: 'Form automation not yet implemented' });
    }
  }

  res.json({ success: true, results });
});

app.listen(PORT, () => {
  console.log(`Automation server running on http://localhost:${PORT}`);
});
