# Etch-a-Sketch

A dynamic, browser-based Etch-a-Sketch drawing pad built with vanilla HTML, CSS, and JavaScript as part of The Odin Project curriculum.

## 🎨 Features

* **Custom Grid Resizing:** Change grid dimensions dynamically anywhere from 1x1 up to 100x100 squares.
* **Randomized RGB Colors:** Every square picks a unique, random color on its initial hover.
* **Progressive Darkening Effect:** Emulates a shaded drawing pad by increasing each square's opacity by 10% per hover, reaching full intensity over 10 passes.
* **Grid Reset:** Wipes the canvas cleanly so you can start drawing fresh without refreshing the page.

## 🛠️ How It Works

1. **DOM & CSS Grid Calculation:** JavaScript creates the grid squares dynamically and calculates their exact dimensions using CSS `calc()` so the grid fits seamlessly inside the container.
2. **Event Delegation:** A single `mouseover` listener attached to the grid container detects when individual squares are touched using `e.target.matches()`.
3. **Dataset State Tracking:** Each square utilizes HTML custom data attributes (`data-opacity`) to track its own hover history independently from other squares.

## 🚀 How to Use

1. Clone or download this repository.
2. Open `index.html` in any web browser (or use VS Code's **Live Server** extension).
3. **Draw:** Move your mouse cursor across the grid to color the squares. Hover over the same square multiple times to make its color more vibrant!
4. **Set Grid Size:** Click the **Set Grid Size** button and enter a number between 1 and 100 to generate a fresh grid.
5. **Reset:** Click the **Reset** button to clear all colors and reset square opacities.

## 🧰 Built With

* HTML5
* CSS3
* JavaScript (ES6+)
