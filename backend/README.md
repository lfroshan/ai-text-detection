# AI Content Detection Backend

A Node.js/Express backend service that uses LangChain and OpenAI to detect AI-generated text content. This application implements a RAG (Retrieval-Augmented Generation) approach using a vector store of AI/human writing characteristics.

## Features

- **AI Text Detection**: Analyzes text to determine if it's likely AI-generated or human-written
- **RAG Implementation**: Uses retrieval-augmented generation with a knowledge base of writing characteristics
- **Vector Store**: In-memory vector store for similarity search
- **Clean Architecture**: Modular design with separate services, controllers, and routes
- **TypeScript**: Full TypeScript implementation with proper typing
- **Error Handling**: Comprehensive error handling and validation

## API Endpoints

### POST `/api/v1/detect`

Analyzes text to detect if it's AI-generated.

**Request Body:**

```json
{
  "text": "Your text content to analyze..."
}
```

**Response:**

```json
{
  "likely_ai": true/false,
  "confidence": 0-100,
  "rationale": "Explanation of the decision"
}
```

### POST `/api/v1/search-similar`

Searches for similar content in the knowledge base.

**Request Body:**

```json
{
  "query": "Text to search for similar content"
}
```

### GET `/api/v1/system-health`

Health check endpoint.

## Setup Instructions

### Prerequisites

- Node.js 18.0.0 or higher
- npm
- OpenAI API key

### Installation

1. **Clone and navigate to the backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   ```bash
   cp .env.example .env
   ```

   Edit the `.env` file and add your OpenAI API key:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   GPT_MODEL=gpt-4o-mini
   ```

4. **Build the project:**

   ```bash
   npm run build
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000`

## Project Structure

```
backend/
├── src/
│   ├── controller/
│   │   └── genAI.controller.ts     # Request handlers
│   ├── route/
│   │   └── genAI.route.ts          # Route definitions
│   ├── util/
│   │   ├── vectorStore.service.ts  # Vector store management
│   │   └── aiDetection.service.ts  # AI detection logic
│   ├── app.ts                      # Express app configuration
│   ├── config.ts                   # Environment configuration
│   └── server.ts                   # Server entry point
├── docs/                           # Knowledge base text files
│   ├── ai_indicators.txt           # AI writing characteristics
│   └── human_indicators.txt        # Human writing characteristics
├── package.json
├── tsconfig.json
└── .env.example
```

## Knowledge Base

The application uses text files in the `docs/` directory as a knowledge base:

- `ai_indicators.txt`: Contains characteristics typical of AI-generated text
- `human_indicators.txt`: Contains characteristics typical of human-written text

You can add more `.txt` files to expand the knowledge base.

## Architecture

### Services

- **VectorStoreService**: Manages document loading, text splitting, and vector storage
- **AIDetectionService**: Handles the main AI detection logic using RAG chain

### Controllers

- **genAI.controller.ts**: Contains request handlers for detection and search endpoints

### Configuration

- Environment-based configuration with validation
- Centralized config management in `config.ts`

## Development

### Available Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build TypeScript to JavaScript
- `npm run start`: Start production server
- `npm run lint`: Run ESLint
- `npm run lint:fix`: Fix ESLint issues

### Adding New Features

1. Create services in `src/util/`
2. Add controllers in `src/controller/`
3. Define routes in `src/route/`
4. Update the main app in `src/app.ts`

## Testing the API

### Using curl:

```bash
# Test health endpoint
curl http://localhost:3000/api/v1/system-health

# Test AI detection
curl -X POST http://localhost:3000/api/v1/detect \
  -H "Content-Type: application/json" \
  -d '{"text":"This is a sample text to analyze for AI generation patterns."}'

# Search similar content
curl -X POST http://localhost:3000/api/v1/search-similar \
  -H "Content-Type: application/json" \
  -d '{"query":"AI writing patterns"}'
```

### Using a REST client (Postman, Insomnia, etc.):

1. Set the method to POST
2. Set the URL to `http://localhost:3000/api/v1/detect`
3. Set Content-Type header to `application/json`
4. Add request body with the text to analyze

## Error Handling

The application includes comprehensive error handling:

- Input validation for all endpoints
- Graceful handling of OpenAI API errors
- Structured error responses
- Logging for debugging

## Security Considerations

- Environment variables for sensitive data
- Input validation and sanitization
- Rate limiting can be added for production use
- CORS configuration available

## Contributing

1. Follow the existing code structure
2. Add proper TypeScript types
3. Include error handling
4. Update documentation as needed

## License

MIT License
