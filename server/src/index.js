import express from 'express';
import cors from 'cors';
import { interviewsRouter } from './routes/interviews.js';
import { aggregationsRouter } from './routes/aggregations.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use('/interviews', interviewsRouter);
app.use('/aggregations', aggregationsRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
