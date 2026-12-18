// DOM elements
const chatLog = document.getElementById("chatLog");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const btnIcon = sendBtn.querySelector("i");

// OpenAI API key
const API_KEY = "API_KEY_HERE";

// Event listener for the chat button
sendBtn.addEventListener("click", sendMessage);

// Array to store the conversation
const messages = [];

// Handles the message user sends in the chat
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

    getResponse()
}

// Function to create and display the user message
function showUserMessages (message) {

    const userMessage = document.createElement("p");

    userMessage.classList.add("userConversation");
    userMessage.textContent = message;

    // Adds the message to the chat log 
    chatLog.appendChild(userMessage)
}

// Function to create and display the ai response
function showAiResponse(answer) {

    const aiResponse = document.createElement("div");

    aiResponse.classList.add("greetContainer");

    aiResponse.innerHTML = `
        <p class="logoNav">FRAM</p>
        <p class="greetMessage"></p>`;
    
    aiResponse.querySelector(".greetMessage").textContent = answer
    
    return chatLog.appendChild(aiResponse)
}

// Function to integrate OpenAI API and send the message
async function getResponse () {

    // The loading state before an answer with the animated loading dots
    const loading = showAiResponse("");

    loading.querySelector(".greetMessage").innerHTML = `
        <span class="messageLoading"></span>
        <span class="messageLoading"></span>
        <span class="messageLoading"></span>`;

    // Disables the send btn while waiting for a response
    sendBtn.disabled = true;
    btnIcon.classList.replace("fa-arrow-up", "fa-x");

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions",{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + API_KEY
            },
            body: JSON.stringify({
                model: "gpt-6-luna",
                messages: messages
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error.message);
        }

        const data = await response.json();
        const answer = data.choices[0].message.content;

        messages.push({
            role: "assistant",
            content: answer
        });

        showAiResponse(answer)
    }
    catch (error) {
        // Error message feedback in the chat window
        const errorMessage =document.createElement("p");

        errorMessage.classList.add("errorMessage");
        errorMessage.textContent = "Failed to connect. Wait and try again later.";

        chatLog.appendChild(errorMessage);

    }
    finally {

        // Removes the loading state, enables the send btn and back to arrow indicator
        loading.remove()
        sendBtn.disabled = false;
        btnIcon.classList.replace("fa-x", "fa-arrow-up");
    }
}