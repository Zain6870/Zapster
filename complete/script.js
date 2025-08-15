const socket = io('http://localhost:3000');
const messageContainer = document.getElementById('message-container');
const messageForm = document.getElementById('send-container');
const messageInput = document.getElementById('message-input');

const name = prompt('What is your name?');
appendMessage('You Joined', 'sent'); // Add "You Joined" as a sent message
socket.emit('new user', name);

socket.on('chat-message', (data) => {
    // Display the received message with the "received" style
    appendMessage(`${data.name}: ${data.message}`, 'received');
});

socket.on('user-connected', (name) => {
    appendMessage(`${name} connected`, 'notification');
});

socket.on('user-disconnected', (name) => {
    appendMessage(`${name} disconnected`, 'notification');
});

// Handle form submission
messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value;

    if (message.trim() !== '') {
        // Add the message to the chat as "sent"
        appendMessage(`You: ${message}`, 'sent');
        socket.emit('send-chat-message', message); // Send the message to the server
        messageInput.value = ''; // Clear the input field
    }
});

// Function to append messages to the container with dynamic styling
function appendMessage(message, type) {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;

    // Apply a class based on the type of message
    if (type === 'sent') {
        messageElement.classList.add('message-sent');
    } else if (type === 'received') {
        messageElement.classList.add('message-received');
    } else if (type === 'notification') {
        // For notifications like "user connected/disconnected"
        messageElement.classList.add('message-notification');
    }

    // Append the message to the message container
    messageContainer.appendChild(messageElement);

    // Automatically scroll to the bottom
    messageContainer.scrollTop = messageContainer.scrollHeight;
}
