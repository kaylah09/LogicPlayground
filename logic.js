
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
console.log(AND(true, true));
console.log(AND(true, false));
console.log(AND(false, true));
console.log(AND(false, false));

// Test disjunction
console.log(OR(true, true));
console.log(OR(true, false));
console.log(OR(false, true));
console.log(OR(false, false));

// Test negation
console.log(NOT(true));
console.log(NOT(false));
