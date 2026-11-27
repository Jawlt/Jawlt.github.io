---
title: "SQLi: test - Test File"
platform: portswigger
topic: sql-injection
difficulty: apprentice
status: in-progress
tags: [sqli, burp]
date: 2026-11-14
time_spent_min: 20
---

# Vulnerability
The category filter is concatenated straight into a SQL query.

# Exploit
Appended ' OR 1=1-- to the category parameter in Burp Repeater, returning unreleased products.

# Why it worked
The comment removed the AND released = 1 condition.

# Fix
Parameterized queries; never build SQL from user input.