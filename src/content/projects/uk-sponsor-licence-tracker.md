---
title: UK Sponsor Licence Tracker
category: Data engineering
status: complete
order: 2
featured: true
summary: "A scheduled pipeline that downloads the Home Office register of licensed visa sponsors, records additions and removals, and feeds a searchable dashboard. 159,611 records tracked across 293 automated updates."
stack: [Python, pandas, SQLite, GitHub Actions, Streamlit]
links:
  - { label: Live dashboard, href: "https://uksponsorlist.streamlit.app/" }
  - { label: Code, href: "https://github.com/sa-diq/uktier2-sponsorlist" }
card:
  preview: pipeline
  challenge: "The UK register of licensed visa sponsors is published as a single file, so changes over time are invisible."
  solution: "An automated pipeline that records additions and removals, feeding a searchable dashboard."
  approach: "A scheduled GitHub Actions job fetches the register, cleans it, compares it with the previous day and stores it in SQLite."
  validation: "Each run matches records on organisation and visa route, so additions and removals are counted against the previous day rather than re-imported. Town names are standardised before comparison."
  outcome: "293 automated updates logged from April 2025 to June 2026; 159,611 records tracked."
  stack: "Python · pandas · BeautifulSoup · SQLite · GitHub Actions · Streamlit"
metrics:
  records: 159611
  updates: 293
---
