# Logic Gate & Truth Table Playground

## Project Overview

The purpose of this project is to create an interactive web application that demonstrates some of the concepts we learned in Discrete Mathematics. The application allows users to enter a logical expression, generate a truth table, and change the truth values of individual variables to see how they affect the overall result.

## Features

- Supports AND, OR, and NOT operators.
- Evaluates expressions based on operator precedence and parentheses.
- Identifies distinct variables within an expression.
- Generates all possible truth-value combinations.
- Detects invalid expressions and displays error messages.
- Allows users to change individual truth values and view the updated result.

## Mathematical Concepts

Throughout the development of this application, we incorporated several concepts from Discrete Mathematics, including:

- Propositional logic
- Logical operators
- Truth tables
- Operator precedence
- Multiplication principle
- Binary representation
- Tautologies and contradictions

We used the multiplication principle to determine the total number of possible truth-value combinations. Since each variable has two possible truth values, the total number of combinations is 2ⁿ, where n is the number of distinct variables.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Visual Studio Code
- Git and GitHub

## How to Run the Application

1. Clone or download the GitHub repository.
2. Open the `index.html` file in a web browser.
3. Enter a logical expression, such as `(A AND B) OR NOT C`.
4. Click the Generate Truth Table button.
5. View the generated truth table.
6. Use the interactive section to change the truth values of individual variables and see how the result changes.

## Project Files

- `index.html` — Contains the structure of the webpage.
- `style.css` — Contains the design and styling of the application.
- `logic.js` — Contains the logical and mathematical functionality, along with the tests used during development.
- `app.js` — Connects the mathematical functionality to the user interface.

## Limitations

The application currently supports AND, OR, and NOT operators and allows a maximum of 10 distinct variables. We limited the number of variables because the number of possible combinations increases exponentially as more variables are added.