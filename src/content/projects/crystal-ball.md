---
title: Crystal Ball
summary: A data project that processes millions of rows of flight data, cleans them down to what matters, and builds regression models to forecast fares.
featured: true
order: 3
kind: Data
status: Code on GitHub
tools: [Python, Polars, LightGBM, FastAPI, React, Plotly, Docker]
links:
  - label: Code on GitHub
    href: https://github.com/jontabiendo/crystall-ball
problem: A lot of companies have plenty of data but not the best ways to use it to make decisions.
result: A pipeline that streams a dataset too big for memory, trains regression models, and shows a likely fare with a range for each booking day.
timeline: Personal project
---

I really love data and using it to drive informed decisions, and I love learning how to create regression models and other data science models. I wanted to build something that does that and shows what I've learned.

## What I built

Crystal Ball processes millions of rows of flight data, cleans them down to just the data that's relevant, and uses that to create regression models. Pick a route and a departure date, and it shows the most likely fare for every booking day from 60 days out to the day before, with a range around each fare.

- **Built for large data:** ingestion is streamed with Polars, so the full dataset never has to fit in memory.
- **Regression models:** LightGBM quantile models give a likely fare and the range around it.
- **Honest evaluation:** the data is split by search date, so the models train on the past and are tested on later searches, and the app reports the error and coverage they actually achieved.
- **A usable app:** a FastAPI service serves predictions to a React and Plotly front end.

## Why it matters

A lot of companies have a lot of data, but they don't always have the best ways of using it to their advantage. I wanted to show something that could help a business make informed decisions in the future.
