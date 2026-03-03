const socket = io();

let currentRoom = "";
let username = "";

// Create Room
function createRoom() {
    username = document.getElementById("username").value;
    const code = document.getElementById("roomCode").value;
    const name = document.getElementById("roomName").value;

    if (!username || !code || !name) {
        alert("Please fill all details");
        return;
    }

    currentRoom = code;

    socket.emit("createRoom", { code, name });
    socket.emit("joinRoom", code);

    enterChatPage(name);
}

// Join Room
function joinRoom() {
    username = document.getElementById("username").value;
    const code = document.getElementById("roomCode").value;

    if (!username || !code) {
        alert("Please enter name and room code");
        return;
    }

    currentRoom = code;
    socket.emit("joinRoom", code);

    enterChatPage("Room: " + code);
}

// Switch to Chat Page
function enterChatPage(title) {
    document.getElementById("welcomePage").style.display = "none";
    document.getElementById("chatPage").style.display = "flex";
    document.getElementById("roomTitle").innerText = title;
}

// Send Message
function sendMessage() {
    const message = document.getElementById("messageInput").value;

    socket.emit("sendMessage", {
        code: currentRoom,
        message: username + ": " + message
    });

    document.getElementById("messageInput").value = "";
}

// Receive Message
socket.on("receiveMessage", (message) => {
    const msgDiv = document.createElement("div");
    msgDiv.innerText = message;
    document.getElementById("messages").appendChild(msgDiv);
});

// Update Chat List
socket.on("updateRooms", (rooms) => {
    const chatList = document.getElementById("chatList");
    chatList.innerHTML = "";

    for (let code in rooms) {
        const li = document.createElement("li");
        li.innerText = rooms[code] + " (" + code + ")";
        chatList.appendChild(li);
    }
});