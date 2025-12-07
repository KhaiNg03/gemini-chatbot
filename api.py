from flask import Flask, request, jsonify
from flask_cors import CORS
from chat_gemini import ask_gemini

app = Flask(__name__)
CORS(app)  # Cho phép frontend truy cập API

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.json
    prompt = data.get("prompt", "")
    if not prompt:
        return jsonify({"error": "No prompt provided"}), 400
    reply = ask_gemini(prompt)
    return jsonify({"reply": reply})

@app.route("/", methods=["GET"])
def home():
    return "Gemini Chatbot API is running."

if __name__ == "__main__":
    app.run(port=5000, debug=True)