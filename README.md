# cf_ai_shopping_assistant

## Overview
This project is an AI-powered shopping assistant built using Cloudflare Workers and Workers AI. It allows users to chat with an AI to get product recommendations and maintains conversation context.

## Features
- Chat-based user interface
- AI responses using Llama 3 (Workers AI)
- Context-aware conversation (memory)
- Simple frontend with HTML, CSS, and JavaScript
- Backend powered by Cloudflare Workers

## Tech Stack
- Cloudflare Workers
- Workers AI (Llama 3.3)
- HTML, CSS, JavaScript

## How to Run

### 1. Install dependencies
npm install

### 2. Add API token
Create a `.env` file:
CLOUDFLARE_API_TOKEN=your_token_here

### 3. Run locally
npm run dev

Then open:
http://127.0.0.1:8787

### 4. Open frontend
Open `index.html` in your browser.

## Example Prompts
- "I want a hoodie under £50"
- "Do you have that in black?"

## Notes
This project demonstrates:
- LLM integration
- Workflow coordination via Cloudflare Workers
- User input via chat interface
- Memory/state handling through conversation history
