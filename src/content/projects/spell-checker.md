---
title: "Spell Checker desktop app (Java Swing)"
date: 2023-11-30
summary: "A group project for my software engineering course at Western: a Java desktop app that finds spelling, capitalization and double-word errors in a text file and suggests fixes."
status: done
difficulty: beginner
tags: [java, swing, junit]
repo: https://github.com/Jawlt/SpellChecker
---

## What it is
A group project for my software engineering course (CS 2212) at Western, built by a team of five. You open a text file, and the app walks through each mistake one at a time and suggests ways to fix it.

## The app
- **Open a file:** use the Open File button, or drag a `.txt` file onto the text area.

- **Fix errors one by one:** the current mistake is highlighted in red, and fixed words turn green. For each mistake the app offers up to five kinds of suggestions:
  - **Substitution:** change one letter (*freind* → *freend*)
  - **Omission:** remove a letter (*messge* → *messe*)
  - **Insertion:** add a missing letter (*messge* → *message*)
  - **Split:** add a space to break up two words stuck together (*notworking* → *not working*)
  - **Reversal:** swap two letters next to each other (*freind* → *friend*)

  You can also type your own fix, ignore the error, or add the word to your personal dictionary. 
![Fixing errors](images/spell-checker/spell-checker.png)

- **More than spelling:** it also catches capital letters missing at the start of a sentence, stray capitals in the middle of a word (*DoG*), and repeated words (*this this*).

- **Personal dictionary:** words you add or ignore are skipped from then on, and you can remove them later.

- **Metrics:** a live count of each type of fix, plus word and character counts.

- **Dark mode**, and saving the corrected file.
![Dark mode](images/spell-checker/spell-checker-1.png)

## What I built
I made the most commits on the team, working mainly on:
- The Swing GUI: layout, the suggestion buttons, highlighting, metrics and dark mode.

- The error checks and correction logic in `checkSpelling`.

- Loading the 370,000-word dictionary into a hash table so each lookup is instant.

- The personal dictionary, and JavaDoc comments across the code.

## What I learned
- Working in a team of five with Git on one shared codebase.

- Using a hash table for fast lookups, and generating suggestions by trying every one-letter change to a word.

- Building a desktop UI in Swing with event handling and drag-and-drop.

- Writing unit and integration tests in JUnit, and documenting code with JavaDoc.
