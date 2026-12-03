# Smart Campus Room Availability Checker

A small demo app for Software Engineering at KBTU (Practices #06-#13, Assignment #06). A student picks a start and an end time for Room 204 and the app says whether the room is available and why. All data is fictional: one room, a fixed current time of 09:00 and one existing booking from 10:00 to 11:00. There is no login, no database and no real booking.

Live demo: https://smart-campus-room-av-gkas.bolt.host
Low-code version (Appsmith): https://zarina-kbtu.appsmith.com/app/smart-campus-room-checker/page1-6b07179e3b65d56fe9786aab?environment=production

## Rules

- Times are entered as 24-hour HH:MM. Anything else gets the message "Please enter both times as HH:MM (for example 09:30)."
- The start must be strictly after 09:00, the end must be later than the start, and the end cannot be after 24:00.
- A slot can be at most 120 minutes long.
- A slot that overlaps the 10:00-11:00 booking is unavailable. Touching it (ending at 10:00 or starting at 11:00) is fine.
- If "Room blocked" is on, every check is unavailable.
- The result only changes when you press "Check availability". Existing bookings are never changed.

## Project structure

- `src/validation.ts`: input validation (HH:MM parsing and formatting)
- `src/booking.ts`: core rules (`evaluateDetailed()` returns the decision and a reason code)
- `src/fixtures.ts`: fictional data (room, current time, bookings)
- `src/App.tsx`: user interface only
- `src/llm/`: optional "Explain availability" feature from Practice #11 (local mock, no real API calls)

## Build and run

Requires Node.js 18 or newer.

```
npm install
npm run dev       # start the app at http://localhost:5173
npx vitest run    # run all unit tests
npm run build     # production build into dist/
npm run lint      # ESLint
npx tsc --noEmit -p tsconfig.app.json   # type check
```

No API keys or environment variables are needed.
