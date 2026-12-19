---
title: "Xccel: ask questions about any YouTube lecture (Hackville 2025, 3rd place)"
date: 2025-01-19
summary: "A Chrome extension that answers questions about the YouTube video you're watching and jumps you to the exact timestamp. Built in a weekend at Hackville 2025, where it won 3rd place."
status: done
difficulty: intermediate
tags: [react, python, fastapi, mongodb, openai, chrome-extension, hackathon]
repo: https://github.com/Jawlt/Xccel
---

## What it is
A hackathon project from [Hackville 2025](https://devpost.com/software/xccel), built with a team of four. **We placed 3rd.**

As students, we kept scrubbing through long lecture videos looking for the one part we needed. Xccel fixes that: open the extension on a YouTube video, ask a question, and it tells you the answer and the timestamp where it starts.
![Extension Layout](images/xccel/xccel.png)

## The app
- **Login:** sign in with Auth0 so your account is saved.

- **Ask about the video:** type a question, or say it out loud with the mic button. The answer streams back with a timestamp.
![Asking a question](images/xccel/xccel-1.png)

- **Jump to the answer:** timestamps show up as markers on a progress bar. Click one and the video skips straight to that moment.

## How it works
1. The extension grabs the video ID from the YouTube page.

2. The backend pulls the youtube video's transcript, splits it into chunks, and turns each chunk into an embedding. These are then saved in MongoDB so a video only gets processed once.

3. When you ask a question, backend fetches the closest chunks in transcript through the MongoDB vector search.

4. GPT-4 (or any other model) answers using only those chunks and gives back one timestamp where the answer begins.

This pattern is called RAG (retrieval-augmented generation): the AI looks things up first instead of guessing.

## What I built
I worked on both the frontend and the backend:
- Setting up the project and moving the backend to Python (FastAPI).

- Speech-to-text, was implmented nearing the end of the hackathon, so that typing isn't the only way to use the extension.

- The name and UI for the extension's components.

- Bug fixes, including one where the frontend kept reloading the video in a loop.

- Moved API keys into `.env` files, and wrote the setup guide and example configs.

## What I learned
- How RAG works: embeddings, vector search, and giving an AI only the context it needs.

- Building a Chrome extension: a popup in React that talks to the YouTube page through a content script.

- Speed matters. At first a 10-minute video took about 4 minutes to process, so we had to cut the slow steps.

- At a hackaton, to many features is a loss on time, we learnt to focus on the core features first, then implement extra when we had time.