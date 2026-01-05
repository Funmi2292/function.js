// =======================
// STRING MANIPULATION FUNCTIONS
// =======================

// Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// =======================
// ARRAY FUNCTIONS
// =======================

// Find Maximum in an array
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum in an array
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

// Filter Array based on a condition
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// =======================
// MATHEMATICAL FUNCTIONS
// =======================

// Factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Check if a number is prime
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Generate Fibonacci sequence up to n terms
function fibonacci(n) {
  let sequence = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

// =======================
// EXAMPLES / TESTING
// =======================

console.log(reverseString("hello"));          // "olleh"
console.log(countCharacters("hello world"));  // 11
console.log(capitalizeWords("hello world"));  // "Hello World"

console.log(findMax([1, 5, 3]));              // 5
console.log(findMin([1, 5, 3]));              // 1
console.log(sumArray([1, 2, 3, 4]));          // 10
console.log(filterArray([1, 2, 3, 4, 5], n => n > 3)); // [4,5]

console.log(factorial(5));                     // 120
console.log(isPrime(7));                       // true
console.log(isPrime(8));                       // false
console.log(fibonacci(6));                     // [0,1,1,2,3,5]
