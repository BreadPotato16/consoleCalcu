const readline = require('readline');

// Setup input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Calculator functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}

function average(a, b) {
    return (a + b) / 2;
}

// Main loop
function main() {
    rl.question("Enter first number: ", (first) => {
        rl.question("Enter second number: ", (second) => {
            rl.question("Choose operation (+, -, *, /, avg): ", (operation) => {
            try {
                const num1 = parseFloat(first);
                const num2 = parseFloat(second);
                const op = operation.trim();

                if (isNaN(num1) || isNaN(num2) || !['+', '-', '*', '/', 'avg'].includes(op)) {
                    console.log("Invalid input! Please enter numbers only and a valid operation.");
                } else {
                    switch (op) {
                        case '+':
                            console.log(`Result: ${add(num1, num2)}`);
                            break;
                        case '-':
                            console.log(`Result: ${subtract(num1, num2)}`);
                            break;
                        case '*':
                            console.log(`Result: ${multiply(num1, num2)}`);
                            break;
                        case '/':
                            console.log(`Result: ${divide(num1, num2)}`);
                            break;
                        case 'avg':
                            console.log(`Result: ${average(num1, num2)}`);
                            break;
                        default:
                            console.log("Invalid operation! Please choose from +, -, *, /, avg.");
                    }
                }
            } catch (err) {
                console.log("Error:", err.message);
            }

            rl.question("\nDo you want to calculate again? (y/n): ", (answer) => {
                if (answer.toLowerCase() === 'y') {
                    main(); // restart loop
                } else {
                    console.log("Exiting program... Goodbye!");
                    rl.close();
                }
            });
        });
    });
 });
}

// Run program
main();
