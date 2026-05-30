import express from 'express';
import cors from 'cors';
import { generateTestCases } from './llmProvider';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/generate', async (req, res) => {
    try {
        const { requirements, providerConfig } = req.body;
        
        if (!requirements || !providerConfig) {
            return res.status(400).json({ error: 'Missing requirements or provider configuration.' });
        }

        const tests = await generateTestCases(requirements, providerConfig);
        res.json({ result: tests });
    } catch (error: any) {
        console.error('Generation Error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate test cases.' });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
