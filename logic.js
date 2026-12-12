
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
function getPrecedence(operator) {
    switch (operator) {
        case "NOT":
            return 3;

        case "AND":
            return 2;

        case "OR":
            return 1;

        default:
            return 0;
    }
}
function infixToPostfix(expression) {
    validateExpression(expression);

    const tokens = tokenize(expression);
    const output = [];
    const operatorStack = [];
    const operators = ["AND", "OR", "NOT"];

    for (const token of tokens) {

        if (token === "(") {
            operatorStack.push(token);
        }

        else if (token === ")") {
            while (operatorStack.length > 0 &&
                   operatorStack[operatorStack.length - 1] !== "(") {

                output.push(operatorStack.pop());
            }

            operatorStack.pop();
        }

        else if (operators.includes(token)) {
            while (
                operatorStack.length > 0 &&
                operatorStack[operatorStack.length - 1] !== "(" &&
                (
                    getPrecedence(operatorStack[operatorStack.length - 1])
                    > getPrecedence(token) ||

                    (
                        getPrecedence(operatorStack[operatorStack.length - 1])
                        === getPrecedence(token) &&
                        token !== "NOT"
                    )
                )
            ) {
                output.push(operatorStack.pop());
            }

            operatorStack.push(token);
        }

        else {
            output.push(token);
        }
    }

    while (operatorStack.length > 0) {
        output.push(operatorStack.pop());
    }

    return output;
}

function testPrecedence(expression, expected) {
    const actual = infixToPostfix(expression);

    if (JSON.stringify(actual) === JSON.stringify(expected)) {
        console.log(`PASS: "${expression}"`);
    } else {
        console.log(`FAIL: "${expression}"`);
        console.log("Expected:", expected);
        console.log("Actual:", actual);
    }
}

function evaluateExpression(expression, values) {
    const postfix = infixToPostfix(expression);
    const operandStack = [];

    for (const token of postfix) {

        if (token === "NOT") {
            const a = operandStack.pop();

            operandStack.push(NOT(a));
        }

        else if (token === "AND") {
            const b = operandStack.pop();
            const a = operandStack.pop();

            operandStack.push(AND(a, b));
        }

        else if (token === "OR") {
            const b = operandStack.pop();
            const a = operandStack.pop();

            operandStack.push(OR(a, b));
        }

        else {
            if (!Object.hasOwn(values, token)) {
                throw new Error(
                    `Missing truth value for ${token}`
                );
            }

            if (typeof values[token] !== "boolean") {
                throw new Error(
                    `Invalid truth value for ${token}`
                );
            }

            operandStack.push(values[token]);
        }
    }

    if (operandStack.length !== 1) {
        throw new Error("Invalid expression evaluation.");
    }

    return operandStack.pop();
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

function testEvaluation(expression, values, expected) {
    try {
        const actual = evaluateExpression(expression, values);

        if (actual === expected) {
            console.log(`PASS: "${expression}"`);
        } else {
            console.log(`FAIL: "${expression}"`);
            console.log("Expected:", expected);
            console.log("Actual:", actual);
        }
    } catch (error) {
        console.log(`FAIL: "${expression}"`);
        console.log(error.message);
    }
}

function testEvaluationError(expression, values, expectedError) {
    try {
        evaluateExpression(expression, values);

        console.log("FAIL: Expected an error");
    } catch (error) {
        if (error.message === expectedError) {
            console.log(`PASS: ${error.message}`);
        } else {
            console.log(`FAIL: ${error.message}`);
        }
    }
}

function generateTruthTable(expression) {
    validateExpression(expression);

    const variables = extractVariables(expression);
    const combinations = generateCombinations(variables);
    const truthTable = [];

    for (const combination of combinations) {
        const result = evaluateExpression(
            expression,
            combination
        );

        truthTable.push({
            ...combination,
            result: result
        });
    }

    return truthTable;
}

function testRowCount(expression, expectedRows) {
    const table = generateTruthTable(expression);

    if (table.length === expectedRows) {
        console.log(`PASS: "${expression}"`);
    } else {
        console.log(`FAIL: "${expression}"`);
        console.log("Expected rows:", expectedRows);
        console.log("Actual rows:", table.length);
    }
}


function testTruthValues(expression, expected) {
    const table = generateTruthTable(expression);

    const actual = table.map(row => row.result);

    if (JSON.stringify(actual) === JSON.stringify(expected)) {
        console.log(`PASS: "${expression}"`);
    } else {
        console.log(`FAIL: "${expression}"`);
        console.log("Expected:", expected);
        console.log("Actual:", actual);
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

// Test operator precedence
console.log(getPrecedence("NOT")); // 3
console.log(getPrecedence("AND")); // 2
console.log(getPrecedence("OR"));  // 1

// Test infix-to-postfix conversion
console.log(infixToPostfix("A OR B AND C"));
console.log(infixToPostfix("NOT A AND B"));
console.log(infixToPostfix("(A OR B) AND C"));
console.log(infixToPostfix("NOT (A AND B)"));
console.log(infixToPostfix("NOT NOT A"));
console.log(infixToPostfix("A AND (B OR (NOT C AND D))"));
console.log(infixToPostfix("A AND B AND C"));

// Automated precedence tests
testPrecedence(
    "A OR B AND C",
    ["A", "B", "C", "AND", "OR"]
);

testPrecedence(
    "NOT A AND B",
    ["A", "NOT", "B", "AND"]
);

testPrecedence(
    "(A OR B) AND C",
    ["A", "B", "OR", "C", "AND"]
);

testPrecedence(
    "NOT (A AND B)",
    ["A", "B", "AND", "NOT"]
);

testPrecedence(
    "NOT NOT A",
    ["A", "NOT", "NOT"]
);

testPrecedence(
    "A AND (B OR (NOT C AND D))",
    ["A", "B", "C", "NOT", "D", "AND", "OR", "AND"]
);

testPrecedence(
    "A AND B AND C",
    ["A", "B", "AND", "C", "AND"]
);

testPrecedence(
    "(A AND B) OR NOT C",
    ["A", "B", "AND", "C", "NOT", "OR"]
);

testPrecedence(
    "A",
    ["A"]
);

testPrecedence(
    "a or not b",
    ["A", "B", "NOT", "OR"]
);

try {
    infixToPostfix("A AND AND B");
    console.log("FAIL: Invalid expression was accepted");
} catch (error) {
    console.log("PASS: Invalid expression rejected");
    console.log(error.message);
}

// Test expression evaluation

console.log(evaluateExpression("A AND B", {
    A: true,
    B: false
}));

console.log(evaluateExpression("A OR B", {
    A: true,
    B: false
}));

console.log(evaluateExpression("NOT A", {
    A: false
}));

console.log(evaluateExpression("(A AND B) OR NOT C", {
    A: true,
    B: false,
    C: false
}));

console.log(evaluateExpression("A OR B AND C", {
    A: true,
    B: false,
    C: false
}));

console.log(evaluateExpression("(A OR B) AND C", {
    A: true,
    B: false,
    C: false
}));

console.log(evaluateExpression("NOT NOT A", {
    A: true
}));

console.log(evaluateExpression("(A AND B) OR A", {
    A: true,
    B: false
}));

testEvaluation(
    "A AND B",
    { A: true, B: false },
    false
);

testEvaluation(
    "A OR B",
    { A: true, B: false },
    true
);

testEvaluation(
    "NOT A",
    { A: false },
    true
);

testEvaluation(
    "(A AND B) OR NOT C",
    { A: true, B: false, C: false },
    true
);

testEvaluation(
    "A OR B AND C",
    { A: true, B: false, C: false },
    true
);

testEvaluation(
    "(A OR B) AND C",
    { A: true, B: false, C: false },
    false
);

testEvaluation(
    "NOT NOT A",
    { A: true },
    true
);

testEvaluation(
    "(A AND B) OR A",
    { A: true, B: false },
    true
);

testEvaluation(
    "NOT (A OR B)",
    { A: false, B: false },
    true
);

testEvaluation(
    "A",
    { A: false },
    false
);


// Tautology
testEvaluation("A OR NOT A", { A: true }, true);
testEvaluation("A OR NOT A", { A: false }, true);

// Contradiction
testEvaluation("A AND NOT A", { A: true }, false);
testEvaluation("A AND NOT A", { A: false }, false);

// Double negation
testEvaluation("NOT NOT A", { A: true }, true);
testEvaluation("NOT NOT A", { A: false }, false);

// Idempotent laws
testEvaluation("A AND A", { A: true }, true);
testEvaluation("A AND A", { A: false }, false);
testEvaluation("A OR A", { A: true }, true);
testEvaluation("A OR A", { A: false }, false);

testEvaluationError(
    "A AND B",
    { A: true },
    "Missing truth value for B"
);

testEvaluationError(
    "A AND B",
    { A: true, B: "false" },
    "Invalid truth value for B"
);

testEvaluationError(
    "A AND AND B",
    { A: true, B: false },
    "Unexpected operator: AND"
);

testEvaluationError(
    "(A OR B",
    { A: true, B: false },
    "Missing closing parenthesis."
);

// Test truth table generation

console.table(generateTruthTable("NOT A"));

console.table(generateTruthTable("A AND B"));

console.table(generateTruthTable("A OR B"));

console.table(
    generateTruthTable("(A AND B) OR NOT C")
);

console.table(
    generateTruthTable("(A AND B) OR A")
);


testRowCount("A", 2);

testRowCount("A AND B", 4);

testRowCount("(A AND B) OR NOT C", 8);

testRowCount("A AND B OR C AND D", 16);

testRowCount("A OR B OR C OR D OR E", 32);

testRowCount("A AND A", 2);

testRowCount("(A AND B) OR A", 4);

testTruthValues(
    "NOT A",
    [true, false]
);

testTruthValues(
    "A AND B",
    [false, false, false, true]
);

testTruthValues(
    "A OR B",
    [false, true, true, true]
);

testTruthValues(
    "(A AND B) OR NOT C",
    [true, false, true, false, true, false, true, true]
);

testTruthValues(
    "(A AND B) OR A",
    [false, false, true, true]
);

testTruthValues(
    "NOT NOT A",
    [false, true]
);
testTruthValues(
    "A OR B AND C",
    [false, false, false, true, true, true, true, true]
);

testTruthValues(
    "(A OR B) AND C",
    [false, false, false, true, false, true, false, true]
);

// Tautology
testTruthValues(
    "A OR NOT A",
    [true, true]
);

// Contradiction
testTruthValues(
    "A AND NOT A",
    [false, false]
);

const table = generateTruthTable("(A AND B) OR A");

const assignments = table.map(({ result, ...variables }) =>
    JSON.stringify(variables)
);

const uniqueAssignments = new Set(assignments);

console.assert(
    uniqueAssignments.size === table.length,
    "Duplicate truth-value assignments detected"
);

try {
    generateTruthTable("A AND AND B");

    console.log("FAIL: Invalid expression accepted");
} catch (error) {
    console.log("PASS: Invalid expression rejected");
    console.log(error.message);
}