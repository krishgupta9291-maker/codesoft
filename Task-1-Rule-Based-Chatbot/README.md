# Task 1 — Rule-Based AI Chatbot (May AI)

## 📝 Project Overview

A highly interactive and responsive rule-based AI chatbot built entirely in vanilla **HTML5, CSS3, and JavaScript**. This project forms part of the **CodSoft Artificial Intelligence Internship Portfolio (Task 1)**. It simulates intelligent conversations using pre-defined natural language rules and regular expression pattern matching, running inside a sleek, modern UI designed to offer an outstanding user experience.

---

## 📸 Screenshots
![May AI Chatbot Interface](assets/screenshots/chatbot_ui_mockup.png)

---

## 🌟 Features
- **Regex NLP Matching Engine**: Case-insensitive pattern checking utilizing regex word boundaries (`\b`) to detect keywords gracefully within full sentences (e.g., matching "exam" inside "when is my exam?" but avoiding word collisions like "history" for "hi").
- **Robust Preprocessing**: Trim leading/trailing whitespaces and reduce multiple consecutive inner spaces to a single space before analyzing user messages.
- **Dynamic UX Bubbles**: Slides up messages into the timeline viewport, displaying beautiful user (dark brown/black) and bot (warm cream/accent borders) bubble themes.
- **Realistic Delay & Loading State**: Simulates conversational thinking with a 550ms delay, during which an animated dot-bouncing typing state indicator (`typing-dots`) is displayed.
- **Scroll Anchoring**: Automatically scrolls down to the newest dialogue bubble as conversations progress.
- **Highly Responsive Layout**: Uses CSS Grid, Flexbox, and media queries to render elegantly from mobile iPhone viewports to widescreen 4K displays.
- **Clean Sidebar Layout**: Modern sidebar featuring recent topics (Academic Portal, General Info, System Health) and interactive button scales.

---

## 🧠 Chatbot Logic Table

The local NLP engine cleans and matches queries based on the following pattern boundaries:

| # | Topic | Pattern | Chatbot Response |
|---|---|---|---|
| 1 | **Greetings** | `/\b(hello\|hi\|hey)\b/i` | *"Hello! How can I help you today?"* |
| 2 | **Well-being** | `/\bhow are you\b/i` | *"I'm doing well. Thank you for asking!"* |
| 3 | **Identity** | `/\b(what is your name\|who are you\|what's your name)\b/i` | *"I am a rule-based chatbot."* |
| 4 | **Academic/College** | `/\b(college\|exam\|exams\|assignment\|assignments\|homework)\b/i` | *"Please contact your faculty or check the college portal."* |
| 5 | **Goodbye** | `/\b(bye\|goodbye\|see you\|tata)\b/i` | *"Goodbye! Have a great day."* |
| 6 | **Default Fallback** | *No Match* | *"Sorry, I don't understand that question."* |

---

## 🛠️ Technologies Used
- **HTML5**: Semantic web structures.
- **CSS3**: Variables-based modern design system, Google Fonts integration (`Outfit` & `Inter`), custom scrollbars, and keyframe animations.
- **JavaScript (ES6)**: Preprocessing, DOM node insertion, regex matching, and timing triggers.

---

## 🚀 How to Run Locally

Since this application is 100% client-side, running it is completely friction-free!
1. Clone or download this folder.
2. Double-click the **`index.html`** file in your file explorer.
3. It will launch instantly in your default web browser (Chrome, Edge, Safari, Firefox) without needing any server setups, package installations, or admin rights.

---

## 🎓 Internship Information
- **Company**: CodSoft
- **Domain**: Artificial Intelligence Internship
- **Task Number**: 1 (Rule-Based Chatbot)
- **Role**: AI Developer Intern

---

## 🔮 Future Improvements
1. **Context Memory**: Tracking a small array of conversational history to support multi-turn reasoning context.
2. **Fuzzy Search / Levenshtein Distance**: Matching words with typos or slight spelling errors to handle natural spelling slips.
3. **Synonyms Expansion**: Mapping user input keywords to synonym groups before executing regex checking.

---

## 👩‍💻 Author Information
- **Developer**: KRISH GUPTA
- **Internship ID**: CodSoft AI Intern
- **GitHub Profile**: [krishgupta9291-maker](https://github.com/krishgupta9291-maker)
