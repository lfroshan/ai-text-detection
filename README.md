# Generative AI Detection System

A sophisticated full-stack application for detecting AI-generated text content using advanced machine learning techniques and semantic analysis. Built with modern web technologies and following clean code architecture principles.

## 🎯 Overview

This system leverages Retrieval-Augmented Generation (RAG) and OpenAI's language models to analyze text and determine the likelihood of it being AI-generated. The application provides confidence scores and detailed analysis to help users identify artificially generated content.

## 🏗️ Architecture

The project follows a clean, modular architecture with clear separation of concerns:

- **Backend**: Node.js/Express API with TypeScript
- **Frontend**: React 18 with Vite and TailwindCSS
- **AI/ML**: LangChain integration with OpenAI models
- **Design Pattern**: Component-driven development with service layer abstraction

## 📁 Project Structure

```
Generative-AI-Detection/
├── backend/                   # Node.js/Express API server
│   ├── src/
│   │   ├── config.ts         # Configuration management
│   │   ├── app.ts            # Express application setup
│   │   ├── server.ts         # Server entry point
│   │   ├── controller/       # Request handlers
│   │   ├── route/            # API route definitions
│   │   ├── service/          # Business logic layer
│   │   └── util/             # Utility functions
│   ├── package.json
│   └── tsconfig.json
├── frontend/                  # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── services/         # API communication layer
│   │   ├── types/            # TypeScript type definitions
│   │   ├── utils/            # Helper functions
│   │   └── App.tsx           # Main application component
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🚀 Features

### Backend Features

- **AI Detection Engine**: Advanced text analysis using OpenAI models
- **Vector Store Integration**: Semantic similarity search capabilities
- **RAG Implementation**: Context-aware content analysis
- **RESTful API**: Clean, documented endpoints
- **TypeScript**: Full type safety and developer experience
- **Error Handling**: Comprehensive error management
- **CORS Support**: Cross-origin resource sharing enabled

### Frontend Features

- **Modern UI**: Clean, responsive design with TailwindCSS
- **Real-time Analysis**: Instant AI detection results
- **Interactive Components**: User-friendly interface elements
- **Loading States**: Visual feedback for user actions
- **Error Handling**: Graceful error management
- **TypeScript**: Type-safe component development
- **Accessibility**: WCAG-compliant design patterns

## 🛠️ Technology Stack

### Backend

- **Runtime**: Node.js (≥18.0.0)
- **Framework**: Express.js
- **Language**: TypeScript
- **AI/ML**: LangChain, OpenAI API
- **Build Tool**: TypeScript Compiler (tsc)
- **Dev Tools**: tsx (TypeScript execution), ESLint

### Frontend

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: TailwindCSS v3
- **Icons**: Lucide React
- **Utilities**: clsx for conditional classes
- **Dev Tools**: ESLint, Vite dev server

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- OpenAI API key

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Generative-AI-Detection
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## 🏃‍♂️ Running the Application

### Development Mode

1. **Start the Backend Server**:

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:3000`

2. **Start the Frontend Development Server** (in a new terminal):

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Production Build

1. **Build the Backend**:

```bash
cd backend
npm run build
npm start
```

2. **Build the Frontend**:

```bash
cd frontend
npm run build
npm run preview
```

## 📡 API Endpoints

### POST `/api/ai-detection/analyze`

Analyzes text content for AI generation probability.

**Request Body**:

```json
{
  "text": "Text content to analyze"
}
```

**Response**:

```json
{
  "isAIGenerated": true,
  "confidence": 0.85,
  "analysis": {
    "perplexity": 15.2,
    "semanticSimilarity": 0.78,
    "patterns": ["repetitive_phrases", "formal_structure"]
  },
  "explanation": "Detailed analysis explanation"
}
```

## 🧪 Testing

### Backend Testing

```bash
cd backend
npm run lint
```

### Frontend Testing

```bash
cd frontend
npm run lint
```

## 📦 Build Scripts

### Backend

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
- `npm run clean` - Remove build artifacts
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically

### Frontend

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Backend Configuration (`backend/src/config.ts`)

- OpenAI API settings
- Server port configuration
- CORS settings
- Environment-specific configurations

### Frontend Configuration

- **Vite**: `vite.config.ts` - Build tool configuration
- **TailwindCSS**: `tailwind.config.js` - Styling framework setup
- **PostCSS**: `postcss.config.js` - CSS processing
- **TypeScript**: `tsconfig.json` - Type checking configuration

## 🌟 Key Design Patterns

### Backend Architecture

- **Service Layer Pattern**: Business logic separation
- **Singleton Pattern**: Configuration management
- **Repository Pattern**: Data access abstraction
- **Dependency Injection**: Loose coupling between components

### Frontend Architecture

- **Component Composition**: Reusable UI building blocks
- **Custom Hooks**: Shared stateful logic
- **Service Layer**: API communication abstraction
- **Type Safety**: Comprehensive TypeScript integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for providing the language models
- LangChain community for the RAG framework
- React and Vite teams for the excellent development tools
- TailwindCSS for the utility-first styling approach

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.

---

**Built with ❤️ using modern web technologies and clean code principles.**
