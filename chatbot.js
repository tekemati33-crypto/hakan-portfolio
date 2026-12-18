
// Teke Portfolio AI Chatbot

const chatButton = document.getElementById("chatbot-button");
const chatWindow = document.getElementById("chatbot-window");
const chatInput = document.getElementById("chat-input");
const sendButton = document.getElementById("send-chat");
const messages = document.getElementById("chatbot-messages");

// Open and close chatbot
chatButton.addEventListener("click", function () {
    chatWindow.style.display =
        chatWindow.style.display === "block" ? "none" : "block";
});

// Display messages
function addMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("chat-message", sender);
    messageDiv.textContent = message;

    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Send message to Python
async function sendMessage() {
    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user-message");
    chatInput.value = "";

    try {
        const response = await fetch("http://127.0.0.1:5001/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        addMessage(data.reply || data.error || "No response received.", "bot-message");

    } catch (error) {
        addMessage("Sorry, I cannot connect to the Python server.", "bot-message");
        console.error(error);
    }
}

// Send button
sendButton.addEventListener("click", sendMessage);

// Send using Enter key
chatInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
