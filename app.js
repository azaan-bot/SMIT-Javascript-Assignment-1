// Q1: Alerts
// Topic: Alerts / Basic Output
// Task: Display a welcome message to the user

alert("Welcome to JavaScript Assignment!") 
// alert() shows a popup message to the user
console.log("Welcome to JavaScript Assignment!") 
// console.log() prints the same message in the browser console for developers

// Q2: Variables for Strings
// Topic: Variables / Strings
// Task: Create a variable to store your name and display it

var my_name = "Azaan Adnan"; // 'myName' variable stores your name as text (string)
// The '+' operator joins (concatenates) text and variables together
// Example: "My name is " + myName → becomes "My name is Azaan Adnan"
alert("My name is"+my_name)
// alert() shows a popup message on the screen for the user
console.log("My name is",my_name)
// console.log() shows the same message in the browser console for debugging

// Q3: Variables for Numbers
// Topic: Variables / Numbers / Math Operations
// Task: Create two numbers, perform addition, and display the result

var num1 = 20
var num2 = 40
var sum = num1 + num2;
console.log("The sum of", num1 ,"+" ,num2, "is" ,sum)

// Q4: Variable Names - Legal and Illegal

// Legal variable names in JavaScript
var user_name = "Amir" // Underscore (_) allowed
var $price = "100"   // Can start with dollar sign ($) — valid
var totalAmount = "400" // Uses camelCase — valid convention
var name = "Azaan" // Starts with a letter — valid
var _score = "95" // Can start with underscore — valid

// Illegal variable names in JavaScript

// var 2name = "john" Cannot start with a number
// var user-name = "Sam" Hyphens (-) are not allowed; use underscore instead
// var class = "Math" 'class' is a reserved keyword in JavaScript
// var first name = "Eve" Spaces are not allowed in variable names
// var @age = 20 Special characters (like @) are not allowed

// Q5: Math Expressions — Familiar Operators
// Topic: Math Operators / Arithmetic

var a = 10
var b = 4
var add= a + b
var subtract= a - b
var multiply= a * b
var divide= a / b
var modulus= a % b
alert("Addition of"+ a +"+"+ b+ "is"+ add)
console.log("Addition of", a ,"+", b, "is", add)
alert("Subtraction of"+ a + "-" + b + "is" + subtract)
console.log("Subtraction of", a , "-" , b, "is" , subtract)
alert("Multiplication of"+ a + "X" + b + "is" + multiply)
console.log("Multiplication of", a , "X" , b , "is" , multiply)
alert("Division of"+ a + "/" + b + "is" + divide)
console.log("Division of", a , "/" , b , "is" , divide)
alert("Modulus of"+ a + "%" + b + "is" + modulus)
console.log("Modulus of", a , "%" , b , "is" , modulus)
// Q6: Math Expressions: Unfamiliar Operators

// Q6a: Modulus Operator
// Topic: Math Operators / Modulus
// Task: Check if a number is even or odd using %

var num = 7
if (num % 2 === 0){
    alert(num +"is even number")
    console.log(num , "is even number")
}
else{
    alert(num + "odd number")
    console.log(num , "odd number")
}
// % gives the remainder after division. Even numbers have remainder 0 when divided by 2.

// Q6b: Pre/Post Increment & Decrement
// Topic: Math Operators / Increment & Decrement

var num = 10
console.log("initial value" , num)
console.log("Pre increment",(++num)) // adds 1 before using
console.log("Post increment",(num++))  // uses value then adds 1
console.log(" After Post increment",num)
console.log("Pre decrement",(--num)) // subtracts 1 before using
console.log("Post decrement",(num--)) // uses value then subtracts 1
console.log("After Post decrement",num)
alert("Check console for increment/decrement explanation!")

// Q7: Concatenating Text Strings
// Topic: Strings / Concatenation

var first_name = "Azaan"
var last_name = "Adnan"
var full_name = first_name + last_name
alert("My name is:" + full_name)
console.log("My name is:" , full_name)
// '+' joins two or more text strings together

// Q8: Prompts
// Topic: User Input / Prompt

var name = prompt("What is your name?")
var color = prompt("What is your favourite color?")
alert("Wow!" + name + "favourite color is" + color)
console.log(name , "favourite color is" , color)
// prompt() takes input from the user

// Q9: if Statements
// Topic: Conditional Statements / if

var num = 10
if (num > 10){
    console.log("true")
}
else{
    console.log("false")
}
// if() checks condition; runs only if true

// Q10: Comparison Operators
// Topic: Comparison Operators / Equality

var a = 5
var b = "5"
console.log(a == b)
console.log(a === b)
alert("a == b "+(a == b) + "a === b"  + (a === b))  // Explanation: == compares only values, === compares both value and datatype.
// == checks value only, === checks value AND type

// Q11: if...else and else if Statements
// Topic: Conditional Statements / if...else

// Step 1: Ask user to enter marks
var marks = prompt("Enter your marks")
// Step 2: Check grade using if...else if conditions
 if (marks >=80){
   grade = ("A1 grade")
}
else if (marks>=60){
    grade = ("A grade")
}
else if (
    marks>=60){
        grade = (" grade")
    }
    else if (
        marks>=40){
            grade= ("C grade")
        }
        else{
        grade = ("Fail")}
        alert("Marks:" + marks + "Wow! your grade is" + grade)
        console.log("Marks:" , marks , grade)
        // Explanation:
// - if: checks a condition (true/false)
// - else if: used for multiple checks (different ranges)
// - else: runs if no condition is true

// Bonus Task: Simple Calculator
// Topic: Math / User Input / Conditional Statements
// Task: Perform calculation based on user input

// Step 1: Get input from the user
var num1 = +prompt("Enter Your First Number")
var operator = prompt("Enter operator")
var num2 = +prompt("Enter Your Second Number")
// Step 2: Check operator and perform calculation
if(operator === "+"){
    result = num1 + num2 // '+' adds two numbers
} 
else if(operator === "-"){
    result = num1 - num2 // '-' subtracts
} 
else if(operator === "*"){
    result = num1 * num2 // '*' multiplies
} 
else if(operator === "/"){
    result = num1 / num2 // '/' divides
}
// Step 3: Show result using alert and console
alert("result:" + result)
console.log(num1,operator,num2,"=",result)
// Explanation:
// - prompt(): takes user input
// - Number(): converts string input into a number
// - if...else: chooses which operation to perform
// - alert(): shows result to user
// - console.log(): prints result for debugging



