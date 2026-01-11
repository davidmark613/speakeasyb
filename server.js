import dotenv from 'dotenv';
// Load environment variables before any other imports
dotenv.config();

import express from 'express';
import cors from 'cors';
import { translateText } from './services/translationService.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Translation service is running' });
});

// Translation endpoint
app.post('/api/translate', async (req, res) => {
  try {
    const { text, sourceLanguage, targetLanguage } = req.body;

    // Validate input
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'Text is required and must be a non-empty string'
      });
    }

    if (!sourceLanguage || !targetLanguage) {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'Both sourceLanguage and targetLanguage are required'
      });
    }

    // Translate the text
    const translatedText = await translateText(text, sourceLanguage, targetLanguage);

    res.json({
      success: true,
      translatedText,
      sourceLanguage,
      targetLanguage
    });
  } catch (error) {
    console.error('Translation error:', error);
    
    // Handle OpenAI API errors
    if (error.response) {
      return res.status(error.response.status || 500).json({
        error: 'Translation failed',
        message: error.response.data?.error?.message || 'Failed to translate text'
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      message: error.message || 'An unexpected error occurred'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: 'An unexpected error occurred'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Translation server running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
});

