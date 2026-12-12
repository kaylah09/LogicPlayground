
// Conjunction
function AND(a, b) {
    return a && b;
}

// Disjunction
function OR(a, b) {
    return a || b;
}

// Negation
function NOT(a) {
    return !a;
}

// Test conjunction
console.log(AND(true, true)); //true
console.log(AND(true, false)); // false
console.log(AND(false, true)); // false
console.log(AND(false, false));// false
// Test disjunction
console.log(OR(true, true)); //true
console.log(OR(true, false)); // true
console.log(OR(false, true));// true
console.log(OR(false, false)); //false

// Test negation
console.log(NOT(true)); //false
console.log(NOT(false)); // true

function generateCombinations(variables) {
   const uniqueVariables = [...new Set(variables)];
   const n = uniqueVariables.length;
    const totalCombinations = 2 ** n;
    const combinations = [];

    for (let i = 0; i < totalCombinations; i++) {
        const binary = i.toString(2).padStart(n, "0");
        const combination = {};

        for (let j = 0; j < n; j++) {
            combination[uniqueVariables[j]] = binary[j] === "1";
        }

        combinations.push(combination);
    }

    return combinations;
}
function extractVariables(expression) {
    const operators = ["AND", "OR", "NOT"];

    const tokens = expression.toUpperCase().match(/[A-Z]+/g) || [];

    const variables = tokens.filter(
        token => !operators.includes(token)
    );

    const uniqueVariables = [...new Set(variables)];

    return uniqueVariables;
}
function tokenize(expression) {
    const tokens = expression.toUpperCase().match(/[A-Z]+|\(|\)|\S/g) || [];

    for (const token of tokens) {
        if (!/^[A-Z]+$/.test(token) &&
            token !== "(" &&
            token !== ")") {

            throw new Error(`Invalid character: ${token}`);
        }
    }

    return tokens;
}

function validateExpression(expression) {
    const tokens = tokenize(expression);

    if (tokens.length === 0) {
        throw new Error("Expression cannot be empty.");
    }

    let expectOperand = true;
    let parenthesisCount = 0;

    for (const token of tokens) {

        if (token === "(") {
            if (!expectOperand) {
                throw new Error("Unexpected opening parenthesis.");
            }

            parenthesisCount++;
        }

        else if (token === ")") {
            if (parenthesisCount === 0) {
                throw new Error("Unmatched closing parenthesis.");
            }

            if (expectOperand) {
                throw new Error("Missing operand before closing parenthesis.");
            }

            parenthesisCount--;
        }

        else if (token === "AND" || token === "OR") {
            if (expectOperand) {
                throw new Error(`Unexpected operator: ${token}`);
            }

            expectOperand = true;
        }

        else if (token === "NOT") {
            if (!expectOperand) {
                throw new Error("Unexpected NOT operator.");
            }
        }

        else {
            if (!expectOperand) {
                throw new Error(`Missing operator before ${token}`);
            }

            expectOperand = false;
        }
    }

    if (parenthesisCount !== 0) {
        throw new Error("Missing closing parenthesis.");
    }

    if (expectOperand) {
        throw new Error("Expression is missing an operand.");
    }

    return true;
}

// Test truth-value combinations

console.log("One variable:");
console.table(generateCombinations(["A"]));

console.log("Two variables:");
console.table(generateCombinations(["A", "B"]));

console.log("Three variables:");
console.table(generateCombinations(["A", "B", "C"]));

console.log("Four variables:");
console.table(generateCombinations(["A", "B", "C", "D"]));

// Test repeated variables
console.log("Repeated variables:");
console.table(generateCombinations(["A", "B", "A"]));

// Test corrected functionality

console.assert(
    generateCombinations(["A", "B", "A"]).length === 4,
    "Repeated variable test failed"
);

console.assert(
    generateCombinations(["A", "A", "A"]).length === 2,
    "Identical variables test failed"
);

console.assert(
    generateCombinations(["A", "B", "C", "A", "B"]).length === 8,
    "Multiple repeated variables test failed"
);

console.assert(
    generateCombinations(["A", "B", "C"]).length === 8,
    "Distinct variables test failed"
);

// Test extracting distinct variables

// Basic logical expression
console.log(extractVariables("(A AND B) OR NOT C"));

// Repeated variables
console.log(extractVariables("(A AND B) OR A"));

// Nested parentheses
console.log(extractVariables("((A OR B) AND (NOT C OR D))"));

// Lowercase input
console.log(extractVariables("a and b or not c"));

// Single variable
console.log(extractVariables("NOT A"));

// Empty expression
console.log(extractVariables(""));

// Multi-letter variable names
console.log(extractVariables("RAIN AND NOT CLOUDY"));

// Automated tests for extracting variables

console.assert(
    JSON.stringify(extractVariables("(A AND B) OR NOT C"))
    === JSON.stringify(["A", "B", "C"]),
    "Basic expression test failed"
);

console.assert(
    JSON.stringify(extractVariables("A AND B OR A"))
    === JSON.stringify(["A", "B"]),
    "Repeated variable test failed"
);

console.assert(
    JSON.stringify(extractVariables("a and not b"))
    === JSON.stringify(["A", "B"]),
    "Lowercase expression test failed"
);

console.assert(
    extractVariables("").length === 0,
    "Empty expression test failed"
);

// Test tokenization
console.log(tokenize("A AND B"));
console.log(tokenize("(A AND B) OR NOT C"));
console.log(tokenize("A AND B OR A"));
console.log(tokenize("((A OR B) AND NOT C)"));
console.log(tokenize("  a   and   not b  "));
console.log(tokenize(""));

// Test invalid characters
try {
    console.log(tokenize("A AND @B"));
} catch (error) {
    console.log(error.message);
}

try {
    console.log(tokenize("A + B"));
} catch (error) {
    console.log(error.message);
}

let errorDetected = false;

try {
    tokenize("A AND @B");
} catch (error) {
    errorDetected = error.message === "Invalid character: @";
}

console.assert(
    errorDetected,
    "Invalid character test failed"
);

// Test valid expressions
console.log(validateExpression("A"));
console.log(validateExpression("A AND B"));
console.log(validateExpression("(A AND B) OR NOT C"));
console.log(validateExpression("NOT NOT A"));
console.log(validateExpression("NOT (A OR B)"));
console.log(validateExpression("((A OR B) AND C)"));
console.log(validateExpression("a and not b"));

// Test invalid expression
try {
    console.log(validateExpression("A AND AND B"));
} catch (error) {
    console.log(error.message);
}

function testValidation(expression, expected) {
    let actual;

    try {
        actual = validateExpression(expression);
    } catch (error) {
        actual = false;
    }

    if (actual === expected) {
        console.log(`PASS: "${expression}"`);
    } else {
        console.log(`FAIL: "${expression}"`);
    }
}

// Valid expressions
testValidation("A", true);
testValidation("A AND B", true);
testValidation("(A AND B) OR NOT C", true);
testValidation("NOT NOT A", true);
testValidation("NOT (A OR B)", true);
testValidation("((A OR B) AND C)", true);

// Invalid expressions
testValidation("A AND AND B", false);
testValidation("OR A", false);
testValidation("A AND", false);
testValidation("(A OR B", false);
testValidation("A OR B)", false);
testValidation("()", false);
testValidation("(A AND)", false);
testValidation("A B", false);
testValidation("A NOT B", false);
testValidation("A(B OR C)", false);
testValidation("NOT", false);
testValidation("", false);
testValidation("A @ B", false);