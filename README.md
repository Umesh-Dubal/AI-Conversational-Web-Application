# AI Conversational Web Application

An AI-powered conversational web application built using the MERN stack. The application provides a chat interface for interacting with Generative AI models and allows users to create, manage, and access previous conversations.

## Features

* AI-powered conversational interface
* Create new conversations
* Store conversations in MongoDB
* View previous conversations
* Delete conversations
* Markdown support for AI responses
* Syntax highlighting for code blocks
* Responsive chat interface
* REST API-based frontend and backend communication

## Tech Stack

### Frontend

* React.js
* JavaScript
* React Markdown
* Rehype Highlight
* HTML
* CSS

### Backend

* Node.js
* Express.js
* REST APIs

### Database

* MongoDB
* Mongoose

### AI

* Generative AI API

## Project Structure

```text
AI-Conversational-Web-Application/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── ...
│   ├── package.json
│   └── ...
│
└── .gitignore
```

## How It Works

1. The user enters a message through the React-based chat interface.
2. The frontend sends the request to the Express.js backend through REST APIs.
3. The backend communicates with the Generative AI API.
4. The generated response is returned to the frontend.
5. Conversations are stored in MongoDB.
6. Users can access their previous conversations from the sidebar.

## Installation

### Clone the Repository

```bash
git clone https://github.com/Umesh-Dubal/AI-Conversational-Web-Application.git

cd AI-Conversational-Web-Application
```

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory and add your required environment variables.

```env
MONGO_URI=your_mongodb_connection_string
AI_API_KEY=your_ai_api_key
```

Start the backend:

```bash
npm start
```

### Frontend Setup

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.


## Future Improvements

* User authentication and authorization
* Streaming AI responses
* Conversation search
* File upload and document-based conversations

