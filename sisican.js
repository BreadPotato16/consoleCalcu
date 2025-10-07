// hello.js
// Simple Calculator Console App using functions, loops, and error handling

const readline = require("readline");

// Create input interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// === Functions ===

// Add
function add(numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

// Subtract
function subtract(numbers) {
  return numbers.reduce((a, b) => a - b);
}

// Multiply
function multiply(numbers) {
  return numbers.reduce((a, b) => a * b, 1);
}

// Divide with error handling for zero
function divide(numbers) {
  if (numbers.includes(0)) {
    throw new Error("Cannot divide by zero!");
  }
  return numbers.reduce((a, b) => a / b);
}

// Average
function average(numbers) {
  return add(numbers) / numbers.length;
}

// === Main Program ===
function startCalculator() {
  console.log("=== Simple Calculator ===");
  console.log("Choose an operation:");
  console.log("1. Add");
  console.log("2. Subtract");
  console.log("3. Multiply");
  console.log("4. Divide");
  console.log("5. Average");
  console.log("6. Exit\n");

  rl.question("Enter your choice (1-6): ", (choice) => {
    if (choice === "6") {
      console.log("Exiting calculator...");
      rl.close();
      return;
    }

    rl.question("Enter numbers separated by space: ", (input) => {
      try {
        const numbers = input.split(" ").map(Number);

        // Error handling for invalid input
        if (numbers.some(isNaN)) {
          throw new Error("Invalid input. Please enter only numbers.");
        }

        let result;
        switch (choice) {
          case "1":
            result = add(numbers);
            console.log(`Result (Addition): ${result}`);
            break;
          case "2":
            result = subtract(numbers);
            console.log(`Result (Subtraction): ${result}`);
            break;
          case "3":
            result = multiply(numbers);
            console.log(`Result (Multiplication): ${result}`);
            break;
          case "4":
            result = divide(numbers);
            console.log(`Result (Division): ${result}`);
            break;
          case "5":
            result = average(numbers);
            console.log(`Result (Average): ${result}`);
            break;
          default:
            console.log("Invalid choice! Please select 1–6.");
        }
      } catch (error) {
        console.error("Error:", error.message);
      }

      console.log("\n"); // new line for clarity
      startCalculator(); // loop again
    });
  });
}

// Start the app
startCalculator();
