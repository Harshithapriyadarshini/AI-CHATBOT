function sendMessage() {

  let input = document.getElementById("userInput");
  let message = input.value.trim();

  if (message === "") return;

  let chatBox = document.getElementById("chatBox");

  // User Message
  let userMsg = document.createElement("div");
  userMsg.classList.add("user-message");
  userMsg.innerText = message;
  chatBox.appendChild(userMsg);

  input.value = "";

  // Typing
  let typing = document.createElement("div");
  typing.classList.add("bot-message");
  typing.innerText = "Typing...";
  chatBox.appendChild(typing);

  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {

    typing.remove();

    let botReply = "";
    let msg = message.toLowerCase();

    // Smart replies
    if (msg.includes("hi") || msg.includes("hello")) {
      botReply = "Hello 👋 How can I help you?";
    }

    else if (msg.includes("how are you")) {
      botReply = "I'm fine 😄 What about you?";
    }

    else if (msg.includes("your name")) {
      botReply = "I'm HarshiAI 🤖";
    }

    else if (msg.includes("ai")) {
      botReply = "AI means Artificial Intelligence 🤖";
    }

    else if (msg.includes("python")) {
      botReply = "Python is a powerful programming language 😄";
    }

    else if (msg.includes("html")) {
      botReply = "HTML is used to create websites 🌐";
    }

    else if (msg.includes("css")) {
      botReply = "CSS is used for styling websites 🎨";
    }

    else if (msg.includes("javascript")) {
      botReply = "JavaScript makes websites interactive ⚡";
    }

    else if (msg.includes("bye")) {
      botReply = "Bye 👋 Have a nice day!";
    }

    else if (msg.includes("joke")) {
      botReply = "Why did the programmer quit his job? 😂 Because he didn't get arrays.";
    }

    else if (msg.includes("time")) {
      let time = new Date().toLocaleTimeString();
      botReply = "Current time is ⏰ " + time;
    }

    else if (msg.includes("date")) {
      let date = new Date().toLocaleDateString();
      botReply = "Today's date is 📅 " + date;
    }

    // ✅ MATH CALCULATOR FEATURE (ADDED)
    else if (/^[0-9+\-*/().\s]+$/.test(msg)) {
      try {
        botReply = "Answer is ➜ " + eval(msg);
      } catch (error) {
        botReply = "Invalid math expression ❌";
      }
    }

    else {
      let replies = [
        "Interesting 😄",
        "Tell me more 👀",
        "That sounds cool 🔥",
        "Nice 😎",
        "I'm still learning 🤖",
        "Awesome ✨"
      ];

      botReply = replies[Math.floor(Math.random() * replies.length)];
    }

    let botMsg = document.createElement("div");
    botMsg.classList.add("bot-message");
    botMsg.innerText = botReply;

    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

  }, 1000);
}

// ENTER KEY
document.getElementById("userInput")
.addEventListener("keydown", function (event) {

  if (event.key === "Enter") {
    sendMessage();
  }

});