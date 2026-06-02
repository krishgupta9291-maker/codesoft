/**
 * script.js
 * Core Chatbot NLP Rule-Based Matching Logic & DOM Controller.
 * Decoupled client-side architecture perfect for GitHub Pages static hosting!
 */

// 1. NLP Pattern Matching Engine
// Predefined rules matching user keywords to appropriate answers using Regex
const CHATBOT_RULES = [
  {
    name: "greetings",
    pattern: /\b(hello|hi|hey)\b/i, // Word boundary checks for common greetings
    reply: "Hello! How can I help you today?"
  },
  {
    name: "wellbeing",
    pattern: /\bhow are you\b/i, // Matches standard well-being queries
    reply: "I'm doing well. Thank you for asking!"
  },
  {
    name: "identity",
    pattern: /\b(what is your name|who are you|what's your name)\b/i, // Identity checks
    reply: "I am a rule-based chatbot."
  },
  {
    name: "academic",
    pattern: /\b(college|exam|exams|assignment|assignments|homework)\b/i, // Student keywords
    reply: "Please contact your faculty or check the college portal."
  },
  {
    name: "goodbye",
    pattern: /\b(bye|goodbye|see you|tata)\b/i, // Goodbye queries
    reply: "Goodbye! Have a great day."
  }
];

// Fallback response when no matching rules are triggered
const DEFAULT_FALLBACK_REPLY = "Sorry, I don't understand that question.";

/**
 * Normalizes input message and returns matched rule response.
 * @param {string} rawMessage - Raw message typed by user.
 * @returns {string} The chatbot response text.
 */
function getBotResponse(rawMessage) {
  // Check for empty or non-string inputs
  if (!rawMessage || typeof rawMessage !== "string") {
    return "Sorry, I didn't receive a valid text message.";
  }

  // Pre-process and normalize text:
  // - Trim spaces
  // - Clean redundant internal whitespaces
  // - Case-insensitive folding (convert to lowercase)
  const cleaned = rawMessage.trim().replace(/\s+/g, " ").toLowerCase();

  console.log(`[NLP Engine] Input: "${rawMessage}" | Cleaned: "${cleaned}"`);

  // Match against regular expression list
  for (const rule of CHATBOT_RULES) {
    if (rule.pattern.test(cleaned)) {
      console.log(`[NLP Engine] Pattern Matched: Rule "${rule.name}"`);
      return rule.reply;
    }
  }

  // If no patterns hit, return fallback
  console.log(`[NLP Engine] Pattern Matched: Default Fallback`);
  return DEFAULT_FALLBACK_REPLY;
}

// 2. DOM CONTROLLER & INTERFACES

document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatViewport = document.getElementById("chat-viewport");
  const scrollAnchor = document.getElementById("scroll-anchor");

  /**
   * Smoothly scrolls the chat viewport to the very bottom.
   */
  function scrollToBottom() {
    scrollAnchor.scrollIntoView({ behavior: "smooth" });
  }

  /**
   * Appends a message bubble in the viewport.
   * @param {string} text - Message text.
   * @param {'user' | 'bot'} sender - The sender identity.
   * @returns {HTMLDivElement} The appended row element.
   */
  function appendMessage(text, sender) {
    const row = document.createElement("div");
    row.classList.add("message-row", sender);

    // Create bot avatar if bot is sending
    if (sender === "bot") {
      const avatar = document.createElement("div");
      avatar.classList.add("avatar");
      row.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.classList.add("message-bubble");
    // Add specific border radius class
    if (sender === "user") {
      bubble.classList.add("rounded-tr-none");
    } else {
      bubble.classList.add("rounded-tl-none");
    }
    
    // Support newline breaks in text bubbles
    bubble.style.whiteSpace = "pre-line";
    bubble.textContent = text;
    
    row.appendChild(bubble);
    
    // Insert before the scroll anchor element
    chatViewport.insertBefore(row, scrollAnchor);
    scrollToBottom();

    return row;
  }

  /**
   * Appends a loading typing bubble in the viewport.
   * @returns {HTMLDivElement} The typing loader row element.
   */
  function appendTypingIndicator() {
    const row = document.createElement("div");
    row.classList.add("message-row", "bot");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    row.appendChild(avatar);

    const bubble = document.createElement("div");
    bubble.classList.add("message-bubble", "rounded-tl-none");

    const typingContainer = document.createElement("div");
    typingContainer.classList.add("typing-dots");
    typingContainer.innerHTML = "<span></span><span></span><span></span>";

    bubble.appendChild(typingContainer);
    row.appendChild(bubble);
    
    chatViewport.insertBefore(row, scrollAnchor);
    scrollToBottom();

    return row;
  }

  // 3. EVENT LISTENER FOR FORM SUBMISSION
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const queryText = chatInput.value.trim();
    if (!queryText) return;

    // A. Add user message bubble
    appendMessage(queryText, "user");
    
    // B. Reset and lock input field
    chatInput.value = "";
    chatInput.disabled = true;
    
    // C. Add typing loading indicator
    const typingIndicator = appendTypingIndicator();

    // D. Simulate realistic thinking time (550ms delay)
    setTimeout(() => {
      // Remove typing bubble
      typingIndicator.remove();

      // Retrieve matched reply
      const reply = getBotResponse(queryText);

      // Append bot response bubble
      appendMessage(reply, "bot");

      // Unlock input field
      chatInput.disabled = false;
      chatInput.focus();
    }, 550);
  });
});
