# Speakeasy Backend Service

Backend service for the Speakeasy translation application using Node.js, Express, and OpenAI API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

3. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

4. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3001` by default.

## API Endpoints

### Health Check
- **GET** `/health`
- Returns server status

### Translate Text
- **POST** `/api/translate`
- Request body:
  ```json
  {
    "text": "Hello, world!",
    "sourceLanguage": "en",
    "targetLanguage": "es"
  }
  ```
- Response:
  ```json
  {
    "success": true,
    "translatedText": "¡Hola, mundo!",
    "sourceLanguage": "en",
    "targetLanguage": "es"
  }
  ```

## Environment Variables

- `OPENAI_API_KEY` (required): Your OpenAI API key
- `PORT` (optional): Server port (default: 3001)

