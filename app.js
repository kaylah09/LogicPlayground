const expressionForm = document.getElementById("expression-form");
const expressionInput = document.getElementById("expression-input");
const errorMessage = document.getElementById("error-message");

const variableCount = document.getElementById("variable-count");
const rowCount = document.getElementById("row-count");

const tableHead = document.getElementById("table-head");
const tableBody = document.getElementById("table-body");

const variableToggles = document.getElementById("variable-toggles");
const expressionResult = document.getElementById("expression-result");

// Handle form submission
expressionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const expression = expressionInput.value.trim();

    errorMessage.textContent = "";

    // Clear previous results
    tableHead.innerHTML = "";
    tableBody.innerHTML = "";
    variableToggles.innerHTML = "";
    variableCount.textContent = "0";
    rowCount.textContent = "0";
    expressionResult.textContent = "--";
    expressionResult.className = "";

    try {
        validateExpression(expression);

        const variables = extractVariables(expression);

        // Prevent excessively large truth tables
        if (variables.length > 10) {
            throw new Error("Please enter no more than 10 distinct variables.");
        }

        const truthTable = generateTruthTable(expression);

        variableCount.textContent = variables.length;
        rowCount.textContent = truthTable.length;

        displayTruthTable(variables, truthTable);
        createVariableToggles(expression, variables);

    } catch (error) {
        errorMessage.textContent = error.message;
    }
});

// Display the complete truth table
function displayTruthTable(variables, truthTable) {

    const headerRow = document.createElement("tr");

    for (const variable of variables) {
        const th = document.createElement("th");
        th.textContent = variable;
        headerRow.appendChild(th);
    }

    const resultHeader = document.createElement("th");
    resultHeader.textContent = "Result";
    headerRow.appendChild(resultHeader);

    tableHead.appendChild(headerRow);

    for (const row of truthTable) {

        const tr = document.createElement("tr");

        for (const variable of variables) {
            const td = document.createElement("td");

            td.textContent = row[variable] ? "T" : "F";

            tr.appendChild(td);
        }

        const resultCell = document.createElement("td");

        resultCell.textContent = row.result ? "T" : "F";

        resultCell.className = row.result
            ? "true-value"
            : "false-value";

        tr.appendChild(resultCell);
        tableBody.appendChild(tr);
    }
}

// Generate interactive variable toggles
function createVariableToggles(expression, variables) {

    const values = {};

    for (const variable of variables) {

        values[variable] = false;

        const label = document.createElement("label");
        label.className = "toggle-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const valueText = document.createElement("span");
        valueText.textContent = "False";

        checkbox.addEventListener("change", function () {

            values[variable] = checkbox.checked;

            valueText.textContent = checkbox.checked
                ? "True"
                : "False";

            updateResult(expression, values);
        });

        label.appendChild(document.createTextNode(variable));
        label.appendChild(checkbox);
        label.appendChild(valueText);

        variableToggles.appendChild(label);
    }

    updateResult(expression, values);
}

// Evaluate the currently selected truth values
function updateResult(expression, values) {

    const result = evaluateExpression(expression, values);

    expressionResult.textContent = result ? "TRUE" : "FALSE";

    expressionResult.className = result
        ? "true-value"
        : "false-value";
}