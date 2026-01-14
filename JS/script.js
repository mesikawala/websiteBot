const sendButton = document.getElementById("sendButton");
sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

const typingMessage = document.createElement("div");
typingMessage.className = "message bot";

const typingIndicator = document.createElement("div");
typingIndicator.className = "typing-indicator";

typingIndicator.innerHTML = `
<div class="typing-dots">
  <span></span>
  <span></span>
  <span></span>
</div>`;

function showTyping() {
  typingIndicator.classList.add("active");
  chatMessages.scrollTop = chatMessages.scrollHeight;
  typingMessage.appendChild(typingIndicator);
  chatMessages.appendChild(typingMessage);
}

function hideTyping() {
  typingIndicator.classList.remove("active");
}

function sendMessage() {
  const message = messageInput.value.trim();
  if (message === "") return;

  // tampilkan pesan user
  addmessage(message, true);
  messageInput.value = "";
  sendButton.disabled = true;
  messageInput.disabled = true;
  showTyping();

  // kirim ke backend
  fetch("/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: message,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      const MIN_TYPING_TIME = 1000;

      setTimeout(() => {
        addmessage(data.reply, false);
        hideTyping();
      }, MIN_TYPING_TIME);
    })
    .catch((err) => {
      hideTyping();
      addmessage("Server error. Coba lagi.", false);
      console.error(err);
    })
    .finally(() => {
      sendButton.disabled = false;
      messageInput.disabled = false;
      messageInput.focus();
    });
}

function addmessage(text, isUser) {
  const messageDIV = document.createElement("div");
  messageDIV.className = `message ${isUser ? "user" : "bot"}`;

  const contentDIV = document.createElement("div");
  contentDIV.className = "message-content";
  contentDIV.innerHTML = `
    ${text}
    <div class="timestamp">${new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    })}</div>`;

  messageDIV.appendChild(contentDIV);
  chatMessages.appendChild(messageDIV);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
