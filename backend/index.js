const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

app.use(cors());
app.use(express.json());

// Multer memory memory storage use karega taaki file direct Python ko stream ki ja sake
const upload = multer({ storage: multer.memoryStorage() });

// 1. Upload Route
app.post('/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Python service ko bhejni hai file multipart form data banakar
        const form = new FormData();
        form.append('file', req.file.buffer, req.file.originalname);

        const response = await axios.post(`${PYTHON_SERVICE_URL}/upload`, form, {
            headers: {
                ...form.getHeaders(),
            },
            maxContentLength: Infinity,
            maxBodyLength: Infinity,
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error in Gateway Upload:', error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.detail || 'Internal Server Error in Gateway',
        });
    }
});

// 2. Get Metadata Route
app.get('/metadata', async (req, res) => {
    try {
        const response = await axios.get(`${PYTHON_SERVICE_URL}/metadata`);
        res.json(response.data);
    } catch (error) {
        console.error('Error in Gateway Metadata:', error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.detail || 'Internal Server Error in Gateway',
        });
    }
});

// 3. Get Filtered Data Route
app.post('/filter', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_SERVICE_URL}/filter`, req.body);
        res.json(response.data);
    } catch (error) {
        console.error('Error in Gateway Filter:', error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.detail || 'Internal Server Error in Gateway',
        });
    }
});

app.listen(PORT, () => {
    console.log(`Node.js API Gateway running on port ${PORT}`);
});