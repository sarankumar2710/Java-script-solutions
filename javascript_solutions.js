// ============================================================
// JavaScript Practice Questions - Complete Solutions (40 Tasks)
// ============================================================


// ============================================================
// SECTION 1 – If / If Else
// ============================================================

// 1. If number is greater than 10, print 'Number is big'
let num = 15;
if (num > 10) {
  console.log("Number is big");
}

// 2. Check if the person is eligible to vote
let age = 20;
if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}

// 3. If temperature > 30 print 'Hot' else print 'Cool'
let temperature = 35;
if (temperature > 30) {
  console.log("Hot");
} else {
  console.log("Cool");
}

// 4. Check if a number is positive or negative
let number = -7;
if (number >= 0) {
  console.log("Positive");
} else {
  console.log("Negative");
}

// 5. Check if a number is even or odd
let n = 8;
if (n % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}


// ============================================================
// SECTION 2 – Else If
// ============================================================

// 1. Grade system: 90+ A, 70+ B, 50+ C, Below 50 Fail
let marks = 75;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 70) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

// 2. Morning / Afternoon / Evening / Night
let hour = 14;
if (hour >= 5 && hour < 12) {
  console.log("Good Morning");
} else if (hour >= 12 && hour < 17) {
  console.log("Good Afternoon");
} else if (hour >= 17 && hour < 21) {
  console.log("Good Evening");
} else {
  console.log("Good Night");
}

// 3. Check if a number is 0, positive, or negative
let val = 0;
if (val > 0) {
  console.log("Positive");
} else if (val < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// 4. Score: >= 100 Winner, 50-99 Good, Below 50 Try again
let score = 85;
if (score >= 100) {
  console.log("Winner");
} else if (score >= 50) {
  console.log("Good");
} else {
  console.log("Try again");
}

// 5. Find the largest among 3 numbers
let a = 10, b = 25, c = 18;
if (a >= b && a >= c) {
  console.log("Largest is:", a);
} else if (b >= a && b >= c) {
  console.log("Largest is:", b);
} else {
  console.log("Largest is:", c);
}


// ============================================================
// SECTION 3 – Switch Statement
// ============================================================

// 1. Print day name
let day = 1;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}

// 2. Traffic light
let trafficLight = "Red";
switch (trafficLight) {
  case "Red": console.log("Stop"); break;
  case "Yellow": console.log("Ready"); break;
  case "Green": console.log("Go"); break;
  default: console.log("Invalid signal");
}

// 3. Print season name based on month
let month = 6;
switch (month) {
  case 12: case 1: case 2:
    console.log("Winter"); break;
  case 3: case 4: case 5:
    console.log("Spring"); break;
  case 6: case 7: case 8:
    console.log("Summer"); break;
  case 9: case 10: case 11:
    console.log("Autumn"); break;
  default: console.log("Invalid month");
}

// 4. Role-based message
let role = "Admin";
switch (role) {
  case "Admin": console.log("Welcome, Admin! You have full access."); break;
  case "User": console.log("Welcome, User! You have limited access."); break;
  case "Guest": console.log("Welcome, Guest! Please log in for more access."); break;
  default: console.log("Unknown role");
}

// 5. Grade performance message
let grade = "B";
switch (grade) {
  case "A": console.log("Excellent!"); break;
  case "B": console.log("Good job!"); break;
  case "C": console.log("Average. Can do better."); break;
  case "D": console.log("Below average."); break;
  case "F": console.log("Failed. Please try again."); break;
  default: console.log("Invalid grade");
}


// ============================================================
// SECTION 4 – For Loop
// ============================================================

// 1. Print numbers 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Print numbers 10 to 1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 3. Print even numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) console.log(i);
}

// 4. Print odd numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
  if (i % 2 !== 0) console.log(i);
}

// 5. Multiplication table of 5
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}


// ============================================================
// SECTION 5 – While Loop
// ============================================================

// 1. Print numbers 1 to 5
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

// 2. Print numbers 5 to 1
let j = 5;
while (j >= 1) {
  console.log(j);
  j--;
}

// 3. Print even numbers from 1 to 10
let k = 1;
while (k <= 10) {
  if (k % 2 === 0) console.log(k);
  k++;
}

// 4. Print sum of numbers from 1 to 10
let sum = 0;
let x = 1;
while (x <= 10) {
  sum += x;
  x++;
}
console.log("Sum:", sum); // 55

// 5. Print square of numbers 1 to 5
let sq = 1;
while (sq <= 5) {
  console.log(`${sq} squared = ${sq * sq}`);
  sq++;
}


// ============================================================
// SECTION 6 – Do While
// ============================================================

// 1. Print numbers 1 to 5
let d1 = 1;
do {
  console.log(d1);
  d1++;
} while (d1 <= 5);

// 2. Print numbers 5 to 1
let d2 = 5;
do {
  console.log(d2);
  d2--;
} while (d2 >= 1);

// 3. Print multiples of 3 up to 30
let d3 = 3;
do {
  console.log(d3);
  d3 += 3;
} while (d3 <= 30);

// 4. Print numbers divisible by 4 from 1 to 20
let d4 = 1;
do {
  if (d4 % 4 === 0) console.log(d4);
  d4++;
} while (d4 <= 20);

// 5. Print numbers until value reaches 10
let d5 = 1;
do {
  console.log(d5);
  d5++;
} while (d5 <= 10);


// ============================================================
// SECTION 7 – For Of
// ============================================================

// 1. Print each character of 'javascript'
for (let char of 'javascript') {
  console.log(char);
}

// 2. Print each fruit from array
let fruits = ['apple', 'banana', 'orange'];
for (let fruit of fruits) {
  console.log(fruit);
}

// 3. Count number of characters in a string
let str = "hello world";
let count = 0;
for (let char of str) {
  count++;
}
console.log("Character count:", count);

// 4. Print only vowels from a string
let word = "programming";
let vowels = "aeiou";
for (let char of word) {
  if (vowels.includes(char)) {
    console.log(char);
  }
}

// 5. Print sum of numbers from an array
let nums = [10, 20, 30];
let total = 0;
for (let num of nums) {
  total += num;
}
console.log("Sum:", total); // 60


// ============================================================
// SECTION 8 – For In (Object)
// ============================================================

// 1. Print all values of a student object
let student = { name: "Alice", age: 21, department: "Computer Science" };
for (let key in student) {
  console.log(student[key]);
}

// 2. Print all keys of an object
for (let key in student) {
  console.log(key);
}

// 3. Print key and value together
for (let key in student) {
  console.log(`${key}: ${student[key]}`);
}


// ============================================================
// SECTION 9 – Functions
// ============================================================

// 1. Function to return addition of two numbers
function add(a, b) {
  return a + b;
}
console.log("Sum:", add(5, 3)); // 8

// 2. Function to return square of a number
function square(num) {
  return num * num;
}
console.log("Square:", square(6)); // 36
