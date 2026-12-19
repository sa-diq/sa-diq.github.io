---
title: Q-P Plot Digitiser
category: "AI & data tools"
status: complete
order: 3
featured: true
summary: "A research tool, built with the University of Leeds School of Earth & Environment and LIDA, that turns published rock strength plots into a shared PostgreSQL database. Users can query it in plain English through an LLM restricted to read-only SQL."
stack: [Python, Streamlit, PostgreSQL, LLM API]
links:
  - { label: Live tool, href: "https://qp-digitiser.streamlit.app/" }
  - { label: Code, href: "https://github.com/sa-diq/rock-strength" }
card:
  preview: qp
  challenge: "Decades of rock mechanics results exist only as plots in published papers, so they can't be analysed together."
  solution: "A web tool that turns published plots into a shared database, which can be queried in SQL or plain English."
  approach: "Interactive axis calibration and point extraction, PostgreSQL storage, and an LLM that translates questions into SQL."
  validation: "Each extracted dataset is checked against an overlay of the original plot. Generated SQL is limited to read-only queries of up to 50 rows."
  outcome: "An open-source research tool built with the University of Leeds School of Earth & Environment and LIDA."
  stack: "Python · Streamlit · PostgreSQL · LLM API (OpenRouter)"
---
