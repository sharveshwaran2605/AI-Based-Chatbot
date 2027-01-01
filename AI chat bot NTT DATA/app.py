from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)#creates a Flask application

# Get API key from .env
api_key = os.getenv("GROQ_API_KEY")
api_key = api_key.strip() if api_key else None

if api_key == "your_groq_api_key_here":
    api_key = None

client = Groq(api_key=api_key) if api_key else None

# Temporary storage
response_cache = {}
chat_history = []
current_chat = []


# Home page
@app.route("/")
def home():
    # Refreshing the page clears temporary chat history
    chat_history.clear()
    current_chat.clear()

    return render_template("index.html")


# Chat API
@app.route("/chat", methods=["POST"])
def chat():

    global current_chat

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "response": "Please send a valid message."
        }), 400

    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({
            "response": "Please enter a message."
        }), 400

    message_lower = user_message.lower()


    # --------------------------------
    # Greeting
    # --------------------------------

    if message_lower in ["hi", "hello", "hey"]:

        bot_response = "Hello! 👋 How can I help you?"

        current_chat.append({
            "user": user_message,
            "bot": bot_response
        })

        return jsonify({
            "response": bot_response,
            "cached": False
        })


    # --------------------------------
    # Farewell
    # --------------------------------

    if message_lower == "bye":

        bot_response = "Goodbye! 👋 Have a great day!"

        current_chat.append({
            "user": user_message,
            "bot": bot_response
        })

        return jsonify({
            "response": bot_response,
            "cached": False
        })


    # --------------------------------
    # Cache
    # --------------------------------
    # Do NOT cache questions that may
    # require current/latest information.
    # --------------------------------

    current_keywords = [
        "current",
        "latest",
        "today",
        "now",
        "recent",
        "recently",
        "who is the current",
        "present",
        "this year"
    ]

    needs_current_information = any(
        keyword in message_lower
        for keyword in current_keywords
    )


    # Use cache only for normal questions
    if not needs_current_information:

        cache_key = message_lower

        if cache_key in response_cache:

            bot_response = response_cache[cache_key]

            current_chat.append({
                "user": user_message,
                "bot": bot_response
            })

            print("Returning cached response.")

            return jsonify({
                "response": bot_response,
                "cached": True
            })


    # --------------------------------
    # Check API key
    # --------------------------------

    if not api_key:

        return jsonify({
            "response": (
                "Groq API key is missing. "
                "Please check your .env file."
            )
        }), 500


    # --------------------------------
    # AI Response
    # --------------------------------

    try:

        system_prompt = """
You are the  AI Assistant.

Give clear, helpful and professional answers.

IMPORTANT RULES:

1. Never intentionally invent facts.
2. If you are not confident about a fact, clearly say that you are not certain.
3. For current, latest, today's or recent information, do not pretend that your knowledge is live.
4. Clearly tell the user when information may be outdated.
5. Keep answers easy to understand.
6. For programming questions, provide simple explanations and examples.
7. Do not claim to have searched the internet unless an actual web search was performed.
"""


        # Tell AI when the question needs
        # up-to-date information

        if needs_current_information:

            system_prompt += """

The user's question appears to require current information.

You do NOT have live web browsing in this chatbot.

Therefore, do not confidently provide potentially outdated
information. Explain that the information should be verified
from an official/current source when necessary.
"""


        completion = client.chat.completions.create(

            model="openai/gpt-oss-120b",

            messages=[
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": user_message
                }
            ],

            temperature=0.5,
            max_tokens=500
        )


        bot_response = completion.choices[0].message.content


        # --------------------------------
        # Save normal responses in cache
        # --------------------------------

        if not needs_current_information:

            response_cache[message_lower] = bot_response


        # --------------------------------
        # Save conversation
        # --------------------------------

        current_chat.append({
            "user": user_message,
            "bot": bot_response
        })


        print("New AI response generated.")


        return jsonify({
            "response": bot_response,
            "cached": False
        })


    except Exception as error:

        print("Groq API Error:", error)

        return jsonify({
            "response": (
                "Sorry, I'm unable to get an AI response right now. "
                "Please try again in a moment."
            )
        }), 500


# --------------------------------
# Get Saved History
# --------------------------------

@app.route("/history", methods=["GET"])
def get_history():

    return jsonify({
        "history": chat_history
    })


# --------------------------------
# New Chat
# --------------------------------

@app.route("/new-chat", methods=["POST"])
def new_chat():

    global current_chat

    if current_chat:

        chat_history.append({
            "title": current_chat[0]["user"],
            "messages": current_chat.copy()
        })

    current_chat = []

    return jsonify({
        "message": "New chat started."
    })


# --------------------------------
# Clear Chat
# --------------------------------

@app.route("/clear-history", methods=["POST"])
def clear_history():

    global current_chat

    chat_history.clear()
    current_chat = []

    return jsonify({
        "message": "Chat history cleared successfully."
    })


# --------------------------------
# Run Flask
# --------------------------------

if __name__ == "__main__":

    app.run(debug=True)