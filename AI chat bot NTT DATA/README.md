# NTT DATA Business Solutions AI Assistant

A simple AI-powered chatbot built with Python, Flask, HTML, CSS, and JavaScript. The app responds to greetings and common queries, and uses the Groq API to generate intelligent replies for general questions.

## Overview

This project is a lightweight web-based chatbot interface designed for quick AI interactions. It includes:

- a clean chat UI
- greeting and farewell handling
- response caching for repeated questions
- Groq API integration for AI-generated responses
- in-memory chat history during the current session
- basic input validation and error handling

## Features

- AI chatbot interface with a modern UI
- Groq API-powered responses
- Built-in greeting responses for `hi`, `hello`, and `hey`
- Built-in farewell response for `bye`
- Question caching to reduce duplicate API calls
- Temporary chat history stored in memory
- Basic validation for empty or invalid messages
- Simple Flask backend with minimal dependencies

## Tech Stack

- Python
- Flask
- HTML
- CSS
- JavaScript
- Groq API
- python-dotenv

## Project Structure

```text
AI chat bot NTT DATA/
├── app.py
├── requirements.txt
├── .env
├── .env.example
├── .gitignore
├── README.md
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
└── Sample files/
```

## Prerequisites

Before running this project, make sure you have:

- Python 3.x installed
- pip installed
- A Groq API key
- A terminal or command prompt

## Setup

1. Open the project folder in VS Code or your terminal.
2. Create a `.env` file in the project root.
3. Add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
```

4. Install dependencies:

```bash
py -m pip install -r requirements.txt
```

## Run the Application

Start the Flask app with:

```bash
py app.py
```

Then open the app in your browser:

```text
http://127.0.0.1:5000
```

## How It Works

1. The user enters a message in the chat interface.
2. The frontend sends the message to the Flask backend.
3. The backend checks for greetings or farewell phrases.
4. For general questions, it checks the in-memory cache.
5. If no cached response exists, it calls the Groq API.
6. The AI response is returned to the user and stored temporarily.

## Important Notes

- Chat history is not stored in a database.
- Data is kept in memory only while the app is running.
- The `.env` file should never be committed to GitHub.
- The app is suitable for local development and demonstration purposes.

## Sample Interactions

### Greeting

```text
User: hello
Bot: Hello! 👋 How can I help you?
```

### Farewell

```text
User: bye
Bot: Goodbye! 👋 Have a great day!
```

### AI question

```text
User: What is Python?
Bot: A high-level programming language...
```

## GitHub-ready Project Description

A Flask-based AI chatbot that uses the Groq API to answer user questions, supports local chat interactions, and includes greeting/farewell handling with cached responses for repeated queries.

## License

This project is currently provided for educational and personal use without a formal license.

If you want to publish it on GitHub later, you can add a license file such as MIT after deciding on your preferred project terms.

---

## Error Handling

The application includes error handling for situations such as:

- Empty user input
- AI API failures
- Network/API communication problems
- Unexpected errors while processing a request

When an AI response cannot be generated, the application displays a meaningful error message instead of leaving the user without a response.

---

## User Interface

The chatbot provides a modern responsive interface containing:

- NTT DATA Business Solutions branding
- AI Assistant header
- Recent conversation section
- New conversation button
- Clear Chat button
- Welcome screen
- AI robot illustration
- Chat message area
- Text input
- Voice input button
- Send button
- AI-generated response display

The interface is designed to work across different screen sizes.

---

## Voice Input

The chatbot provides a microphone button that allows users to enter messages using voice input when supported by the web browser.

The browser's speech recognition functionality converts the user's speech into text and places it in the chat input field.

Browser support may vary depending on the browser and operating system.

---

## Security

The Groq API key is stored in the `.env` file instead of being hardcoded into the source code.

The `.env` file should not be committed to GitHub.

The `.gitignore` file is configured to prevent the `.env` file from being tracked.

---

## Testing Checklist

The following functionality can be tested manually:

### Chat

- [ ] Enter a normal question
- [ ] Click Send
- [ ] Verify that an AI response is displayed

### Greeting

- [ ] Enter `hi`
- [ ] Enter `hello`
- [ ] Enter `hey`
- [ ] Verify that the greeting response is displayed

### Farewell

- [ ] Enter `bye`
- [ ] Verify that the farewell response is displayed

### Validation

- [ ] Try sending an empty message
- [ ] Verify that an empty request is not processed

### Caching

- [ ] Ask a question
- [ ] Ask the exact same question again
- [ ] Verify that the cached response is returned

### Chat History

- [ ] Send multiple messages
- [ ] Verify that previous messages remain visible

### New Conversation

- [ ] Click `New conversation`
- [ ] Verify that a new conversation is started

### Clear Chat

- [ ] Send messages
- [ ] Click `Clear Chat`
- [ ] Verify that the current chat is cleared

### Voice Input

- [ ] Click the microphone button
- [ ] Speak a question
- [ ] Verify that the speech is converted into text

### Error Handling

- [ ] Test the application when the AI API is unavailable
- [ ] Verify that a meaningful error message is displayed

### Responsive UI

- [ ] Test the application on a desktop browser
- [ ] Resize the browser window
- [ ] Test the interface on a smaller screen

---

## Limitations

- Chat history is temporary and is not stored permanently.
- Cached responses are lost when the application restarts.
- The application does not use a database.
- AI responses depend on the availability of the Groq API.
- AI-generated responses may occasionally be inaccurate.
- Voice input depends on browser support for speech recognition.

---

## Future Improvements

Possible future improvements include:

- Permanent chat history using a database
- User authentication
- Multiple conversation management
- Chat export functionality
- File upload support
- Improved voice interaction
- More advanced response caching
- Deployment to a cloud platform
- Additional AI models
- Admin dashboard and usage monitoring

---

## GitHub Security

Before pushing the project to GitHub, verify that the following files are not committed:

```text
.env
__pycache__/
*.pyc
.venv/
venv/
```

The actual Groq API key must never be published publicly.

Use `.env.example` to show the required environment variable without exposing the real API key.

---

## Author

NTT DATA Business Solutions AI Assistant

Developed as an academic/project submission demonstrating:

- Frontend development
- Backend development
- REST API integration
- AI API integration
- Temporary in-memory data handling
- Response caching
- Input validation
- Error handling
- Responsive web design