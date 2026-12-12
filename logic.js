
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