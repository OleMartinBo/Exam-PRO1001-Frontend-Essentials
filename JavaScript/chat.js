// DOM
const chatLog = document.getElementById("chatLog");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// OpenAI API key
const API_KEY = "ADD HERE";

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

    getResponse()
}

// Handles and creates a new HTML element for the user message
function showUserMessages (message) {

    // Creates a new HTML element, add the css and message
    const userMessage = document.createElement("p");

    userMessage.classList.add("userConversation");
    userMessage.textContent = message;

    // Adds the message to the chat log 
    chatLog.appendChild(userMessage)
}

// Handles and creates a new HTML element for the ai response
function showAiResponse(answer) {

    const aiResponse = document.createElement("div");

    aiResponse.classList.add("greetContainer");

    aiResponse.innerHTML = `
        <p class="logoNav">FRAM</p>
        <p class="greetMessage"></p>`;
    
    aiResponse.querySelector(".greetMessage").textContent = answer
    
    chatLog.appendChild(aiResponse)
}

// OpenAI integration
async function getResponse () {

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
            throw new Error("HTTP Error " + response.status)
        }

        const data = await response.json();
        console.log(data);

        const answer = data.choices[0].message.content;

        messages.push({
            role: "assistant",
            content: answer
        });

        showAiResponse(answer)
    }
    catch (error) {
        console.log(error)
    }
}