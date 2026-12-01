// DAILY DOSE OF INSPIRATION
// CodeAlpha Random Quote Generator


// 1. Select HTML elements

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const buttonElement = document.getElementById("new-quote");


// 2. Storage configuration

const STORAGE_KEY = "dailyDoseQuoteState_v1";

let shuffledIndices = [];
let currentIndex = 0;
let lastQuoteIndex = -1;


// 3. Fisher-Yates shuffle algorithm

function shuffleQuotes() {

    shuffledIndices = quotes.map((quote, index) => index);

    for (let i = shuffledIndices.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffledIndices[i], shuffledIndices[j]] =
        [shuffledIndices[j], shuffledIndices[i]];

    }

    // Prevent repetition between two sets

    if (
        shuffledIndices.length > 1 &&
        shuffledIndices[0] === lastQuoteIndex
    ) {

        const j = 1 + Math.floor(
            Math.random() * (shuffledIndices.length - 1)
        );

        [shuffledIndices[0], shuffledIndices[j]] =
        [shuffledIndices[j], shuffledIndices[0]];

    }

    currentIndex = 0;

}


// 4. Save progress

function saveProgress() {

    const state = {
        shuffledIndices: shuffledIndices,
        currentIndex: currentIndex,
        lastQuoteIndex: lastQuoteIndex,
        quoteCount: quotes.length
    };

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );

    } catch (error) {

        console.warn("Unable to save quote progress.");

    }

}


// 5. Restore saved progress

function loadProgress() {

    try {

        const savedState = localStorage.getItem(STORAGE_KEY);

        if (savedState) {

            const state = JSON.parse(savedState);

            const validState =
                state.quoteCount === quotes.length &&
                Array.isArray(state.shuffledIndices) &&
                state.shuffledIndices.length === quotes.length &&
                new Set(state.shuffledIndices).size === quotes.length &&
                state.shuffledIndices.every(index =>
                    Number.isInteger(index) &&
                    index >= 0 &&
                    index < quotes.length
                ) &&
                Number.isInteger(state.currentIndex) &&
                state.currentIndex >= 0 &&
                state.currentIndex <= quotes.length &&
                Number.isInteger(state.lastQuoteIndex) &&
                state.lastQuoteIndex >= -1 &&
                state.lastQuoteIndex < quotes.length;

            if (validState) {

                shuffledIndices = state.shuffledIndices;
                currentIndex = state.currentIndex;
                lastQuoteIndex = state.lastQuoteIndex;

                return;

            }

        }

    } catch (error) {

        console.warn("Unable to restore quote progress.");

    }

    shuffleQuotes();

}


// 6. Display the next quote

function generateQuote() {

    if (quotes.length === 0) {

        quoteElement.textContent = "No quotes available.";
        authorElement.textContent = "";
        buttonElement.disabled = true;

        return;

    }

    // Start a new set when all quotes are displayed

    if (currentIndex >= shuffledIndices.length) {

        shuffleQuotes();

    }

    const quoteIndex = shuffledIndices[currentIndex];

    const selectedQuote = quotes[quoteIndex];

    // Update website content

    quoteElement.textContent = selectedQuote.text;

    authorElement.textContent = "— " + selectedQuote.author;

    // Update internal progress

    lastQuoteIndex = quoteIndex;

    currentIndex++;

    // Save progress in browser

    saveProgress();

}


// 7. Button event listener

buttonElement.addEventListener("click", generateQuote);


// 8. Initialize website

loadProgress();

generateQuote();

