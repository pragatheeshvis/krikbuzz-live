# Krikbuzz Live
    npm install
    ADMIN_EMAIL=admin@x.com ADMIN_PASSWORD=change-me JWT_SECRET=long-random LLM_API_KEY=your-groq-key npm start
Open http://localhost:3000. Without LLM_API_KEY, templates and keyword matching are used.

## Walkthrough answers
- **Missed balls:** every ball has an increasing seq. The client reconnects with `since`; the server replays from SQLite and subscribes in one synchronous step, so nothing can slip between.
- **No invented stats:** the LLM only picks a question type; SQL produces the numbers. Commentary with a number not in the ball data is replaced by a template. Other wording errors are still possible.
- **At 100,000 fans:** the single Node process breaks first (fan-out CPU, memory, sockets). Next: several WebSocket instances with Redis pub/sub, one separate simulator, Postgres, and a moderation queue.

## Choices
- Predictions are open only for the next over. 10 points for the right bucket, 3 for an adjacent one.
- Moderation falls back to a word list if the LLM is unavailable.
- SQLite needs a persistent disk when deployed.
