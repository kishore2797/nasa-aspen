import express from 'express';
import cors from 'cors';
import aspenRoutes from './routes/aspen.js';
import { createMission, addActivity } from './data/aspen.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/aspen', aspenRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'ASPEN API' }));

const m = createMission('Mars 2025');
addActivity(m.id, 'Drive', 0, 120, 'drive');
addActivity(m.id, 'Science', 120, 90, 'science');

app.listen(process.env.PORT || 3008, () => console.log('📋 ASPEN API :3008'));
