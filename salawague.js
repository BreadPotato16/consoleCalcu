const readline = require('readline');

// salawague.js
// Node.js console app: add, subtract, multiply, divide, average
// Uses functions, loops, and error handling.


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

function parseNumbers(input) {
    if (!input) throw new Error('No input provided.');
    // accept numbers separated by spaces or commas
    const parts = input.split(/[,\s]+/).filter(Boolean);
    const nums = parts.map(p => {
        const n = Number(p);
        if (Number.isNaN(n)) throw new Error(`Invalid number: "${p}"`);
        return n;
    });
    if (nums.length === 0) throw new Error('No valid numbers found.');
    return nums;
}

function add(nums) {
    return nums.reduce((a, b) => a + b, 0);
}

function subtract(nums) {
    if (nums.length === 1) return nums[0];
    return nums.slice(1).reduce((acc, n) => acc - n, nums[0]);
}

function multiply(nums) {
    return nums.reduce((a, b) => a * b, 1);
}

function divide(nums) {
    if (nums.length === 1) return nums[0];
    return nums.slice(1).reduce((acc, n) => {
        if (n === 0) throw new Error('Division by zero encountered.');
        return acc / n;
    }, nums[0]);
}

function average(nums) {
    return add(nums) / nums.length;
}

async function main() {
    console.log('Simple calculator. Enter numbers separated by space or comma.');
    console.log('Operations: add, sub, mul, div, avg, exit');

    while (true) {
        try {
            const op = (await ask('\nOperation (add/sub/mul/div/avg/exit): ')).trim().toLowerCase();
            if (!op) continue;
            if (op === 'exit') break;

            const raw = await ask('Enter numbers: ');
            const nums = parseNumbers(raw);

            let result;
            switch (op) {
                case 'add':
                    result = add(nums);
                    break;
                case 'sub':
                case 'subtract':
                    result = subtract(nums);
                    break;
                case 'mul':
                case 'multiply':
                    result = multiply(nums);
                    break;
                case 'div':
                case 'divide':
                    result = divide(nums);
                    break;
                case 'avg':
                case 'average':
                    result = average(nums);
                    break;
                default:
                    console.log('Unknown operation. Use add, sub, mul, div, avg, or exit.');
                    continue;
            }

            console.log(`Result: ${result}`);
        } catch (err) {
            console.error('Error:', err.message);
        }
    }

    rl.close();
    console.log('Goodbye.');
}

main().catch(err => {
    console.error('Unexpected error:', err);
    rl.close();
});