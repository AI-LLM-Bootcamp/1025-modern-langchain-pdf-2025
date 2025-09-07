# Modern LangChain + PDF Loading App Frontend (2025)

A modern Next.js frontend application for PDF loading, management, and AI-powered Q&A with React 19 and LangChain integration.

## Technology Stack (2025)

- **Next.js**: 15.1.3
- **React**: 19.0.0
- **React DOM**: 19.0.0
- **TypeScript**: 5.7.2 (with modern type definitions)
- **Axios**: 1.7.9 (for API communication)
- **Lodash**: 4.17.21 (for utility functions)
- **CSS Modules**: For styling (same approach as original)

## Setup Instructions

### Prerequisites
- Node.js 18+ (recommended: Node.js 20+)
- npm (comes with Node.js)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features

- **PDF Upload & Management**: Upload, view, edit, and delete PDF files
- **Complete PDF Q&A Interface**: Chat with any uploaded PDF using LangChain AI
- **Modern React 19**: Latest React features with enhanced concurrent rendering
- **Real-time PDF Operations**: Upload, select, filter, and manage PDFs
- **AI-Powered Chat**: Ask questions about PDF content and get intelligent answers
- **Responsive Design**: CSS modules with mobile-first approach

## New Features Added (Missing from Original)

The original frontend was **incomplete** - it only had PDF management but no Q&A functionality. This modern version includes:

- ✅ **PDF Chat Component**: Complete chat interface for asking questions about PDFs
- ✅ **Chat Button**: Easy access to Q&A for each PDF
- ✅ **Chat Modal**: Beautiful overlay chat interface
- ✅ **Message History**: Track conversation with each PDF
- ✅ **Loading States**: Visual feedback during AI processing
- ✅ **Error Handling**: Graceful error messages for failed requests

## Key Differences from Original Version

- **Next.js 15.1.3**: Latest Next.js version with improved performance and features
- **React 19**: Latest React version with enhanced concurrent features and improved performance
- **TypeScript Integration**: Added full TypeScript support for better development experience
- **Modern Dependencies**: Updated all dependencies to latest 2025 versions
- **COMPLETE functionality**: Added the missing PDF Q&A chat interface that was missing in original
- **Enhanced UI**: Better icons, hover effects, and user experience
- **Same styling approach**: CSS modules preserved as in original
- **Same component structure**: All components maintain the same structure and patterns

## Component Architecture

### Core Components
- **pdf-list.js**: Main component managing PDF upload, display, and filtering
- **pdf.js**: Individual PDF item with view, chat, and delete actions
- **pdf-chat.js**: **[NEW]** Complete chat interface for PDF Q&A
- **layout.js**: Layout wrapper component

### New Chat Functionality
```javascript
// Chat with any PDF
const handleChatPdf = (pdf) => {
  // Opens beautiful chat modal
  // Connect to LangChain backend
  // Real-time Q&A with PDF content
}
```

## Project Structure

```
langchain-pdf-app/
├── components/
│   ├── layout.js          # Layout wrapper component
│   ├── pdf.js             # Individual PDF item component (enhanced with chat)
│   ├── pdf-list.js        # PDF list and upload component (with chat integration)
│   └── pdf-chat.js        # [NEW] Complete PDF Q&A chat interface
├── pages/
│   ├── _app.js            # App wrapper
│   ├── _document.js       # HTML document structure
│   ├── index.js           # Home page
│   └── api/               # API routes (if any)
├── styles/
│   ├── globals.css        # Global styles
│   ├── Home.module.css    # Home page styles
│   ├── layout.module.css  # Layout component styles
│   ├── pdf.module.css     # PDF component styles (enhanced)
│   ├── pdf-list.module.css # PDF list component styles
│   └── pdf-chat.module.css # [NEW] Chat interface styles
├── public/
│   ├── chat-icon.svg      # [NEW] Chat button icon
│   ├── send-icon.svg      # [NEW] Send message icon
│   ├── document-view.svg  # PDF view icon
│   └── delete-outline.svg # Delete icon
└── package.json           # Dependencies and scripts
```

## Backend Integration

This frontend connects to a FastAPI backend with LangChain integration. The chat feature communicates with:
- **PDF Q&A Endpoint**: `POST /pdfs/qa-pdf/{id}` - Ask questions about specific PDF
- **PDF Management**: Full CRUD operations for PDF files

Make sure the backend is running on `http://localhost:8000` or update the `NEXT_PUBLIC_API_URL` environment variable accordingly.

## Complete Application Features

Unlike the original incomplete frontend, this modern version provides:

1. **Upload PDFs** ✅ 
2. **Manage PDFs** ✅ (view, edit, delete, filter)
3. **View PDFs** ✅ (direct file access)
4. **Chat with PDFs** ✅ **[NEW - was missing from original]**
5. **AI-powered answers** ✅ **[NEW - complete LangChain integration]**

Now you have a **complete, fully-functional PDF + LangChain application**!