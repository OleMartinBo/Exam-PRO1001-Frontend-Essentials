// DOM
const chatLog = document.getElementById("chatLog");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Event listener for the chat button
sendBtn.addEventListener("click", sendMessage);

// Array to store the conversation
const messages = [];

// Handles the message sent in the chat
function sendMessage() {

    const message = userInput.value.trim();

    if (!message) {
        return;
    }

    //Pushes the message to the array
    messages.push({
        role: "user",
        content: message
    })

    showUserMessages(message)
    userInput.value = "";
    console.log(message);
}

// Creates a new HTML element for the user message
function showUserMessages (message) {

    // Creates a new HTML element, add the css and message
    const userMessage = document.createElement("p");

    userMessage.classList.add("userConversation");
    userMessage.textContent = message;

    // Adds the message to the chat log 
    chatLog.appendChild(userMessage)
}