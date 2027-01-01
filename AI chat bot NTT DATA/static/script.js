const input = document.getElementById("message-input");
const chatBox = document.getElementById("chat-box");
const sendButton = document.getElementById("send-button");


// ==========================================
// Initial Chat Screen
// ==========================================

function showWelcomeMessage() {
    chatBox.innerHTML = `
        <div class="welcome-screen" id="welcome-screen">
            <div class="welcome-icon">🤖</div>
            <h1>What would you like to ask about today?</h1>
            <p>I'm your AI Assistant. Ask me about technology, programming, software, or any general question.</p>
        </div>
    `;
}


// ==========================================
// Send Message
// ==========================================

async function sendMessage() {

    const message = input.value.trim();

    if (!message) return;


    // Hide welcome screen
    const welcomeScreen =
        document.querySelector(".welcome-screen");

    if (welcomeScreen) {
        welcomeScreen.classList.add("hidden");
    }


    // Prevent multiple requests
    input.disabled = true;
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";


    // Display user message
    addMessage(message, "user");


    // Clear input
    input.value = "";


    // Show typing indicator
    const typingMessage = document.createElement("div");

    typingMessage.classList.add(
        "message",
        "bot",
        "typing-message"
    );

    typingMessage.innerHTML = `
        <div class="bot-content">
            🤖 Assistant is typing...
        </div>
    `;

    chatBox.appendChild(typingMessage);

    chatBox.scrollTop = chatBox.scrollHeight;


    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });


        const data = await response.json();


        // Remove typing indicator
        typingMessage.remove();


        // Display AI response
        addMessage(data.response || "Sorry, no response was returned.", "bot");


    } catch (error) {

        console.error("Error:", error);


        // Remove typing indicator
        typingMessage.remove();


        addMessage(
            "Sorry, I'm unable to get an AI response right now. Please try again.",
            "bot"
        );

    }


    // Enable input again
    input.disabled = false;

    sendButton.disabled = false;
    sendButton.textContent = "Send";

    input.focus();

}


// ==========================================
// Add Message
// ==========================================

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        "message",
        sender
    );


    if (sender === "bot") {

        messageDiv.innerHTML = renderMarkdown(message);

    } else {

        messageDiv.textContent = message;

    }


    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

}


// ==========================================
// Load Saved Chat History
// ==========================================

async function loadHistory() {

    try {

        const response = await fetch("/history");

        const data = await response.json();

        displayHistory(data.history);

    } catch (error) {

        console.error(
            "Unable to load chat history:",
            error
        );

    }

}


// ==========================================
// Display Chat History
// ==========================================

function displayHistory(history) {

    const historyContainer =
        document.getElementById("history-list");

    if (!historyContainer) return;

    historyContainer.innerHTML = "";

    if (history.length === 0) {

        historyContainer.innerHTML = `
            <div class="empty-history">
                No conversations yet
            </div>
        `;

        return;
    }


    history.forEach(function(conversation, index) {//loop       

        const historyItem =
            document.createElement("div");

        historyItem.classList.add("history-item");

        historyItem.textContent =
            "💬 " + conversation.title;

        historyItem.onclick = function() {//calls the history
            openConversation(index);//coversation is loaded
        };

        historyContainer.appendChild(historyItem);

    });

}


// ==========================================
// Open Previous Conversation
// ==========================================

async function openConversation(index) {

    try {

        const response = await fetch("/history");

        const data = await response.json();

        const conversation =
            data.history[index];

        if (!conversation) return;

        chatBox.innerHTML = "";

        conversation.messages.forEach(function(message) {

            addMessage(message.user, "user");

            addMessage(message.bot, "bot");

        });

    } catch (error) {

        console.error(
            "Unable to open conversation:",
            error
        );

    }

}


// ==========================================
// New Chat
// ==========================================

async function startNewChat() {

    try {

        const response =
            await fetch("/new-chat", {

                method: "POST"

            });


        if (!response.ok) {

            console.error(
                "Unable to save current conversation."
            );

            return;
        }


        // Start fresh chat screen
        showWelcomeMessage();


        // Update sidebar
        loadHistory();


        // Focus input
        input.focus();


    } catch (error) {

        console.error(
            "Unable to start new chat:",
            error
        );

    }

}


// ==========================================
// Clear Current Chat
// ==========================================

async function clearChat() {
    try {
        const response = await fetch("/clear-history", { method: "POST" });

        if (!response.ok) {
            throw new Error("Unable to clear chat.");
        }

        showWelcomeMessage();
        loadHistory();
        input.focus();
    } catch (error) {
        console.error("Unable to clear chat:", error);
        addMessage("Sorry, the chat could not be cleared.", "bot");
    }
}


// ==========================================
// Enter Key Support
// ==========================================

input.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    }
);


// ==========================================
// Escape HTML
// ==========================================

function escapeHtml(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// ==========================================
// Markdown Renderer
// ==========================================

function renderMarkdown(text) {

    let html = escapeHtml(text);


    // Code blocks
    html = html.replace(
        /```(\w+)?\n([\s\S]*?)```/g,
        function(match, language, code) {

            return `
                <div class="code-block">

                    ${
                        language
                        ? `<div class="code-language">
                            ${language}
                           </div>`
                        : ""
                    }

                    <pre><code>${code}</code></pre>

                </div>
            `;

        }
    );


    // Headings
    html = html.replace(
        /^### (.*)$/gm,
        "<h3>$1</h3>"
    );


    html = html.replace(
        /^## (.*)$/gm,
        "<h2>$1</h2>"
    );


    html = html.replace(
        /^# (.*)$/gm,
        "<h1>$1</h1>"
    );


    // Bold
    html = html.replace(
        /\*\*(.*?)\*\*/g,
        "<strong>$1</strong>"
    );


    // Italic
    html = html.replace(
        /\*(.*?)\*/g,
        "<em>$1</em>"
    );


    // Inline code
    html = html.replace(
        /`([^`]+)`/g,
        "<code>$1</code>"
    );


    // Bullet points
    html = html.replace(
        /^[-*] (.*)$/gm,
        "<li>$1</li>"
    );


    html = html.replace(
        /(<li>.*<\/li>)/gs,
        "<ul>$1</ul>"
    );


    // Numbered lists
    html = html.replace(
        /^\d+\. (.*)$/gm,
        "<li>$1</li>"
    );


    // New lines
    html = html.replace(
        /\n/g,
        "<br>"
    );


    return `
        <div class="bot-content">
            ${html}
        </div>
    `;

}


// ==========================================
// Load History When Page Opens
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        showWelcomeMessage();

        loadHistory();

        input.focus();

    }
);


// ==========================================
// Voice Input
// ==========================================

function startVoiceInput() {

    // Check browser support
    if (!("webkitSpeechRecognition" in window) &&
        !("SpeechRecognition" in window)) {

        alert("Voice input is not supported in this browser.");

        return;
    }


    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    const micButton = document.getElementById("mic-button");


    // Start listening animation
    micButton.classList.add("listening");

    micButton.disabled = true;


    recognition.start();


    // When speech is detected
    recognition.onresult = function(event) {

        const spokenText =
            event.results[0][0].transcript;

        input.value = spokenText;


        // Automatically send the message
        sendMessage();

    };


    // If an error occurs
    recognition.onerror = function(event) {

        console.error(
            "Speech recognition error:",
            event.error
        );

        alert(
            "Sorry, I couldn't understand your voice. Please try again."
        );

    };


    // When listening stops
    recognition.onend = function() {

        // Remove listening animation
        micButton.classList.remove("listening");


        // Enable microphone again
        micButton.disabled = false;

        input.focus();

    };

}


// ==========================================
// Sidebar Navigation
// ==========================================

function setActiveNav(clickedButton) {

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(function(item) {

        item.classList.remove("active");

    });

    clickedButton.classList.add("active");

}


// Chat button
function showChat() {

    const button = event.currentTarget;

    setActiveNav(button);

    const chatArea = document.getElementById("chat-box");

    if (chatArea) {

        chatArea.scrollTop = 0;

    }

}


// Chat History button
function showHistory() {

    const button = event.currentTarget;

    setActiveNav(button);

    const historyList =
        document.getElementById("history-list");

    if (historyList) {

        historyList.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


