# Daily Dose of Inspiration

A responsive Random Quote Generator developed as part of the CodeAlpha App Development Internship.

## About the Project

Daily Dose of Inspiration is an interactive web application that displays inspirational quotations from a collection of 200 unique quotes across 10 categories.

## Features

- 200 unique quotations
- 100 AI-generated original quotes and 100 famous quotations and sayings
- Random quote displayed when the website opens
- Fisher–Yates shuffle algorithm
- No repeated quotes within each complete cycle
- Automatic reshuffling after each cycle
- Prevention of consecutive repetitions between cycles
- Browser-based progress storage using localStorage
- Responsive design for desktop, tablet and mobile
- Keyboard accessibility and reduced-motion support

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Web Storage API
- Git and GitHub

## Project Structure

```text
CodeAlpha_QuoteGenerator/
├── index.html
├── style.css
├── script.js
├── quotes.js
├── favicon.svg
└── README.md
```

## How It Works

The application uses the Fisher–Yates shuffle algorithm to randomly arrange quote indices. Each quote is displayed once per cycle before the collection is reshuffled.

The application stores its progress using localStorage, allowing users to continue their quote cycle after refreshing or reopening the website in the same browser.

## Testing

Automated testing was performed across two complete cycles, covering 400 quote displays.

- First cycle: 200 unique quotes — Passed
- Second cycle: 200 unique quotes — Passed
- Consecutive repetition between cycles — None observed

## Run Locally

Download or clone the repository.

Open a terminal inside the project folder and run:

```bash
python -m http.server 8000
```

Visit http://localhost:8000 in your browser.

## Learning Outcomes

- Frontend web development
- Responsive web design
- DOM manipulation
- JavaScript event handling
- Arrays, objects, functions and loops
- Randomization algorithms
- JSON and browser storage
- Software testing and debugging
- Version control and deployment

## Quotation Credits

AI-generated original quotations are credited to Daily Dose Originals. Famous quotations are credited to their respective authors or traditional sources where known. Some attributions and translations require further verification.

## Developer

S Smruthi

App Development Intern — CodeAlpha