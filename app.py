
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "TEKE PYTHON BACKEND IS WORKING!"


@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "Teke Python backend is working!"
    })


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")

    if not isinstance(message, str):
        return jsonify({"reply": "Invalid message"}), 400

    message = message.strip().lower()

    if not message:
        reply = "Please type a message."
    elif message in ["hi", "hello", "hey"]:
        reply = "Hello! Welcome to Teke's Portfolio!"
    elif "name" in message:
        reply = "My name is Teke. I am a Full-Stack Web Developer."
    elif "skill" in message:
        reply = "I work with HTML, CSS, JavaScript, Python, Flask, Node.js and MySQL."
    else:
        reply = "Thank you for visiting Teke's Portfolio!"

    return jsonify({
        "status": "success",
        "reply": reply
    })


if __name__ == "__main__":
    print("TEKE PYTHON BACKEND STARTED")
    app.run(host="127.0.0.1", port=5001, debug=True)
