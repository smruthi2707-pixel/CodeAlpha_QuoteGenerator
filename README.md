
# Daily Dose of Inspiration

A Random Quote Generator developed as part of the CodeAlpha App Development Internship.

## About the Project

Daily Dose of Inspiration is a responsive web application that displays inspirational quotations from famous authors, poets and historical personalities.

## Live Demo

[Click here to visit Daily Dose of Inspiration](https://smruthi2707-pixel.github.io/CodeAlpha_QuoteGenerator/)

## Features

- 200 famous quotations across 10 categories
- Author attribution and literary source references
- Random quote generation
- Fisher-Yates shuffle algorithm
- No repeated quotations within each shuffle cycle
- Browser storage to preserve quote history
- Responsive and mobile-friendly design
- Clean lavender-themed user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Web Storage API (localStorage)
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

The application uses the Fisher-Yates shuffle algorithm to randomize the quotation collection.

Each quotation is displayed once per shuffle cycle. After all 200 quotations have been displayed, the application generates a new shuffled sequence.

Browser localStorage preserves the shuffle progress between visits when storage is available.

## Run Locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Run the following command:

```bash
python -m http.server 8000
```

4. Open http://localhost:8000 in your browser.

## Quotation Credits

The collection contains quotations selected from historical literary works, poems, essays and plays.

Author names and source references are included in the quotation dataset. Some wording and attributions may vary between editions and require further verification.

## Learning Outcomes

- HTML structure and semantic elements
- CSS styling and responsive design
- JavaScript arrays, objects and functions
- DOM manipulation
- Event handling
- Randomization algorithms
- Browser storage
- Software testing
- Git and GitHub version control

## Developer

S Smruthi

