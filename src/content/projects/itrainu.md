---
title: "itrainU: AI-presented corporate training (QHacks 2025)"
date: 2025-01-26
summary: "A hackathon project that turns a company's training documents into a slideshow, presented by an AI avatar that answers spoken questions and quizzes you at the end."
status: done
difficulty: intermediate
tags: [nextjs, python, fastapi, mongodb, openai, hackathon]
repo: https://github.com/Jawlt/itrainU
---

## What it is
A hackathon project from [QHacks 2025](https://devpost.com/software/corptrain/), built with a team of four. Corporate training is usually a pile of documents nobody remembers. itrainU turns those documents into a short presentation that an AI avatar teaches, so training feels more like a lesson than reading.

![Login Page](images/itrainu/itrainu.png)
![Login Page 2](images/itrainu/itrainu-1.png)

## The app
- **Upload your material:** drop in a PDF, Word file or text file, give the training a title and its learning goals.
![Upload Materials](images/itrainu/itrainu-2.png)

- **Auto-generated slides:** the app writes a 4-slide Google Slides deck (an intro plus 3 content slides), with a speaking script for each slide.

- **AI presenter:** an animated avatar reads each slide's script out loud while the slides play.
![Presentation](images/itrainu/itrainu-3.png)

- **Ask questions by voice:** hit the mic, ask a question, and the avatar answers using only your uploaded documents.

- **Quiz at the end:** the avatar asks you questions, checks your spoken answers, and gives quick feedback.

- **Saved trainings:** log in with Auth0, and your trainings are saved in MongoDB to replay later.

## How it works
1. Uploaded documents are split into chunks and turned into embeddings, then stored in MongoDB.

2. GPT-4o (or any other moddel) writes the slide content and scripts, and the Google Slides API builds the deck.

3. Questions use RAG: MongoDB vector search finds the most relevant chunks, and GPT-4 answers from them.

4. The browser's speech APIs handle the avatar's voice and listening to your questions.

## What we built
- A Next.js and Tailwind frontend with the upload page, training player, avatar and mic button.

- A FastAPI backend for slide generation and the RAG chat.

- Auth0 login, and API routes to save, load and delete trainings.

## What I learned
- How to chain several AI steps (writing slides, building them, answering questions) into one app.

- Using RAG so answers stay grounded in the company's own documents.

- Picking reliability over ambition: a simple avatar that works beats a fancy one that doesn't.

- Good UX matters as much as the tech behind it.