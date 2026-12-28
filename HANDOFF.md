# AirSketch: project report and handoff (26 Dec 2026)

## Purpose
AI course final project (50 marks), due **28 Dec 2026**. Problem: drawing tools need touch or a mouse, and early learning can be passive. AirSketch lets a learner draw in the air and get AI feedback.

## Instructor's requirements
- Individual AI app using Generative AI, with a real use case, good prompts, friendly UI, 3+ features, tested, publicly deployed. No exposed API keys. You must be able to explain it.
- Deployed app (20), printed documentation + PDF (20), LinkedIn post covering introduction, solution, features (10).
- Documentation sections: Title; Student details (name, reg. no.); Problem; Objectives; Solution; Flowchart; Tools; Features; Prompt engineering; Screenshots; Testing (input, expected, observed); Conclusion.
- Classroom: PDF, app link, LinkedIn link. The brief also mentions a recorded demonstration.

## Blueprint
Webcam -> MediaPipe HandLandmarker (in browser) -> pinch draws on canvas -> PNG -> `POST /api/ai` -> Gemini -> JSON {title, text, items} -> side panel.

| File | Role |
|---|---|
| public/index.html | UI, drawing, hand tracking |
| api/ai.js | Serverless function: prompts, key rotation |
| package.json, .gitignore, README.md | Config and setup |

Stack: HTML/CSS/JavaScript, Canvas, MediaPipe, Gemini API (`gemini-3.8-flash`, override with GEMINI_MODEL), Netlify.
Features: air/mouse drawing, 5 glow colours, undo/clear/save, guess, teach, story, scored challenge, read aloud.
Prompts: see PROMPTS in api/ai.js. Each asks for fixed JSON so the UI can display it reliably.

## Done
Code written, UI redesigned, key rotation added. JavaScript syntax-checked only.

## Not done (in order)
1. Deploy: `npx netlify-cli init`, then `npx netlify-cli env:set GEMINI_API_KEYS "key1,key2,key3"`, then `npx netlify-cli deploy --prod`.
2. Test on the live link and note what actually happens:

| Test | Expected | Observed |
|---|---|---|
| Start camera, pinch | Line follows finger | |
| Mouse drawing, undo | Draws, removes last line | |
| Guess a cat | "Cat" or close | |
| Teach / Story | Readable answer | |
| Challenge + Score | Score out of 10 | |
| AI button, empty canvas | "Draw something first" | |
| Camera blocked | Error message, mouse still works | |

3. Fix bugs (check Netlify logs).
4. Screenshots and a short screen recording.
5. Write the 12-section PDF, print one copy.
6. LinkedIn post (draft in README.md).
7. Submit on Classroom.

## For another assistant or developer
Give them this file plus the zip. Never share API keys.
