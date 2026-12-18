// DOM
const chatLog = document.getElementById("chatLog");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Event listener for the chat button
sendBtn.addEventListener("click", sendMessage);

function sendMessage() {

    const message = userInput.value.trim();

    if (!message) {
        return;
    }

    console.log(message);
}
