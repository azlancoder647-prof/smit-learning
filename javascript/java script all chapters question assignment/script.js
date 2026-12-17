// is file me 21 se 40 chapter ke Q/A hn 


//chapter 21-25 Starts String methods


//question 1

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");
// var fullName = firstName + " " + lastName;
// alert("Hello " + fullName);



//question2

// var userInput = prompt("Enter your favorite mobile phone model:");
// var userLength = userInput.length;
// alert("Your favorite phone model is: " + userInput + "\nLength of the string is: " + userLength);

//question3

// var word = "Pakistani";
// var index = word.indexOf("n");
// alert("String: " + word + "\nIndex of 'n': " + index);


//question4

// var word = "Hello World";
// var lastIndex = word.lastIndexOf("l");
// alert("String: " + word + "\nLast index of 'l': " + lastIndex);


//question5

// var word = "Pakistani";
// var charAtIndex = word.charAt(3);
// alert("String: " + word + "\nCharacter at index 3: " + charAtIndex);

//question6

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");
// var fullName = firstName.concat(" ", lastName);
// alert("Hello " + fullName);


//question7

// var city = "Hyderabad";
// var replacedCity = city.replace("Hyder", "Islam");
// alert("City: " + city + "\nAfter replacement: " + replacedCity);

//question8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var replacedMessage = message.replace(/and/g, "&");
// alert("Original message: " + message + "\nAfter replacement: " + replacedMessage);


//question9

// var stringNumber = "472";
// var number = Number(stringNumber);
// alert("Value: " + stringNumber + "\nType: " + typeof stringNumber + "\n\nValue: " + number + "\nType: " + typeof number);

//question10

// var userInput = prompt("Enter a string:");
// var upperCaseInput = userInput.toUpperCase();
// alert("User input: " + userInput + "\nUpper case: " + upperCaseInput);


//question11

// var userInput = prompt("Enter a string:");
// var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
// alert("User input: " + userInput + "\nTitle case: " + titleCaseInput);

//question12

// var num = 35.36;
// var numString = num.toString().replace(".", "");
// alert("Number: " + num + "\nResult: " + numString);


//question13

// var username = prompt("Enter a username:");
// var isValid = true;
// for (var i = 0; i < username.length; i++) {
//     var charCode = username.charCodeAt(i);
//     if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
//         isValid = false;
//         break;
//     }
// }
// alert("Username is valid: " + isValid);

//question14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// var isAvailable = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         isAvailable = true;
//         break;
//     }
// }
// alert("Item is available: " + isAvailable);
//question15

// var password = prompt("Enter a password:");
// var isValid = true;
// if (password.length < 6) {
//     isValid = false;
// } else if (!/^[a-zA-Z]/.test(password)) {
//     isValid = false;
// } else if (!/[0-9]/.test(password)) {
//     isValid = false;
// } else if (/[^a-zA-Z0-9]/.test(password)) {
//     isValid = false;
// }
// alert("Password is valid: " + isValid);

//question16

// var university = "University of Karachi";
// var universityArray = university.split("");
// for (var i = 0; i < universityArray.length; i++) {
//     document.write(universityArray[i] + "<br>");
// }


//question17

// var userInput = prompt("Enter a string:");
// var lastChar = userInput.charAt(userInput.length - 1);
// alert("User input: " + userInput + "\nLast character: " + lastChar);


//question18

// var text = "The quick brown fox jumps over the lazy dog";
// var count = (text.match(/the/gi) || []).length;
// alert("Text: " + text + "\nThere are " + count + " occurrences of the word 'the'.");


//chapter 21-25 Ends String methods

//chapter 26-30 Starts String methods

// ==============================
// Question 1
// ==============================

// var number1 = prompt("Enter a positive number");

// number1 = parseFloat(number1);

// document.write("<h2>Question 1</h2>");
// document.write("Number: " + number1 + "<br>");
// document.write("Round off value: " + Math.round(number1) + "<br>");
// document.write("Floor value: " + Math.floor(number1) + "<br>");
// document.write("Ceil value: " + Math.ceil(number1) + "<br>");


// ==============================
// Question 2
// ==============================

// var number2 = prompt("Enter a negative floating point number");

// number2 = parseFloat(number2);

// document.write("<h2>Question 2</h2>");
// document.write("Number: " + number2 + "<br>");
// document.write("Round off value: " + Math.round(number2) + "<br>");
// document.write("Floor value: " + Math.floor(number2) + "<br>");
// document.write("Ceil value: " + Math.ceil(number2) + "<br>");


// ==============================
// Question 3
// ==============================

// var number3 = prompt("Enter a number");

// number3 = parseFloat(number3);

// document.write("<h2>Question 3</h2>");
// document.write("The absolute value of " + number3 + " is " + Math.abs(number3) + "<br>");


// ==============================
// Question 4
// ==============================

// var dice = Math.floor(Math.random() * 6) + 1;

// document.write("<h2>Question 4</h2>");
// document.write("Random dice value: " + dice + "<br>");


// ==============================
// Question 5
// ==============================

// var coin = Math.floor(Math.random() * 2) + 1;

// document.write("<h2>Question 5</h2>");

// if (coin == 1) {
//     document.write("1 <br> Random coin value: Tails");
// } else {
//     document.write("2 <br> Random coin value: Heads");
// }


// ==============================
// Question 6
// ==============================

// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("<h2>Question 6</h2>");
// document.write("Random number between 1 and 100: " + randomNumber);


// ==============================
// Question 7
// ==============================

// var weight = prompt("Enter your weight in kilograms");

// weight = parseFloat(weight);

// document.write("<h2>Question 7</h2>");
// document.write("The weight of user is " + weight + " kilograms");


// ==============================
// Question 8
// ==============================

// var secretNumber = Math.floor(Math.random() * 10) + 1;

// var userGuess = prompt("Enter a number between 1 and 10");

// userGuess = parseInt(userGuess);

// document.write("<h2>Question 8</h2>");

// if (userGuess == secretNumber) {
//     document.write("Congratulations! Your answer is correct.");
// } else {
//     document.write("Try again!");
// }

//chapter 26-30 Ends String methods

//chapter 31-34 starts here


// ==========================================
// Question 1 Answer
// ==========================================
// var currentDate = new Date();
// document.write(currentDate + "<br><br>");


// ==========================================
// Question 2 Answer
// ==========================================
// var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// var now = new Date();
// var currentMonth = months[now.getMonth()];
// alert("Current month: " + currentMonth);


// ==========================================
// Question 3 Answer
// ==========================================
// var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var today = new Date();
// var currentDay = days[today.getDay()];
// alert("Today is " + currentDay);


// ==========================================
// Question 4 Answer
// ==========================================
// var dayCheck = new Date().getDay();
// if (dayCheck === 0 || dayCheck === 6) {
// document.write("It's Fun day<br><br>");
// }


// ==========================================
// Question 5 Answer
// ==========================================
// var dateOfMonth = new Date().getDate();
// if (dateOfMonth < 16) {
// document.write("First fifteen days of the month<br><br>");
// } else {
// document.write("Last days of the month<br><br>");
// }


// ==========================================
// Question 6 Answer
// ==========================================
// var d = new Date();
// var millisecSince1970 = d.getTime();
// minutesSince1970 = millisecSince1970 / (1000 * 60);

// document.write("Current Date: " + d + "<br>");
// document.write("Elapsed milliseconds since January 1, 1970: " + millisecSince1970 + "<br>");
// document.write("Elapsed minutes since January 1, 1970: " + minutesSince1970 + "<br><br>");


// ==========================================
// Question 7 Answer
// ==========================================
// var currentHours = new Date().getHours();
// if (currentHours < 12) {
// alert("Its AM");
// } else {
// alert("It's PM");
// }


// ==========================================
// Question 8 Answer
// ==========================================
// var laterDate = new Date("December 31, 2020");
// document.write("Later date: " + laterDate + "<br><br>");


// ==========================================
// Question 9 Answer
// ==========================================
// var ramadanStart = new Date("June 18, 2015");
// var currentTime = new Date();
// var diffInMs = currentTime.getTime() - ramadanStart.getTime();
// var daysPassed = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
// alert(daysPassed + " days have passed since 1st Ramadan, 2015");


// ==========================================
// Question 10 Answer
// ==========================================
// var refDate = new Date();
// var start2015 = new Date("January 1, 2015");
// var elapsedSeconds = Math.floor((refDate.getTime() - start2015.getTime()) / 1000);

// document.write("On reference date " + refDate + ",<br>");
// document.write(elapsedSeconds + " seconds had passed since beginning of 2015<br><br>");


// ==========================================
// Question 11 Answer
// ==========================================
// var dateObj = new Date();
// document.write("current date: " + dateObj + "<br>");
// var extractedHours = dateObj.getHours();
// dateObj.setHours(extractedHours - 1);
// document.write("1 hour ahead, it will be " + dateObj + "<br><br>");


// ==========================================
// Question 12 Answer
// ==========================================
// var currDate100 = new Date();
// var currentYear = currDate100.getFullYear();
// var pastDate = new Date();
// pastDate.setFullYear(currentYear - 100);

// alert("current date: " + currDate100 + "\n100 years back, it was " + pastDate);


// ==========================================
// Question 13 Answer
// ==========================================
// var userAge = +prompt("Enter your age:");
// var thisYear = new Date().getFullYear();
// var birthYear = thisYear - userAge;

// document.write("Your age is " + userAge + "<br>");
// document.write("Your birth year is " + birthYear + "<br><br>");


// ==========================================
// Question 14 Answer
// ==========================================
// var customerName = "ABC Customer";
// var allMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// var billMonth = allMonths[new Date().getMonth()];
// var numberOfUnits = 410;
// var chargesPerUnit = 16;

// var netAmountPayable = numberOfUnits * chargesPerUnit;
// var latePaymentSurcharge = 350;
// var grossAmountPayable = netAmountPayable + latePaymentSurcharge;

// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + billMonth + "</b><br>");
// document.write("Number of units: <b>" + numberOfUnits + "</b><br>");
// document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");
// document.write("Net Amount Payable (within Due Date): <b>" + netAmountPayable.toFixed(2) + "</b><br>");
// document.write("Late payment surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
// document.write("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable.toFixed(2) + "</b><br>");



//chapter 31-34 Ends here


//chapter 35-38 Starts here

// 1. Write a function that displays current date & time in your browser.

// answer


// function displayCurrentDateTime() {
//   var now = new Date();
//   var output = now.toString().replace("Pakistan Standard Time" , "PKT");
//   if (typeof document !== "undefined") {
//     document.write(output + "<br>");
//   }
//   return output;
// }

// displayCurrentDateTime()

// 2. Write a function that takes first & last name and then it greets the user using his full name.

// answer


// function greetUser() {
//   var firstName = prompt("Enter your first name:");
//   var lastName = prompt("Enter your last name:");

//   var fullName = ((firstName || "") + " " + (lastName || "")).trim();
//   var greeting = "Hello, " + fullName + "! Welcome.";

//   document.write(greeting + "<br>");
//   return greeting;
// }

// greetUser();


// 3. Write a function that adds two numbers (input by user) and returns the sum of two numbers.

// answer


// function addTwoNumbers() {
//   var num1 = Number(prompt("Enter first number:"));
//   var num2 = Number(prompt("Enter second number:"));


//   document.write("hello the sum of " + (num1) + " and" + " "  + (num2) + " " + "is " + (num1 + num2));
// }

// addTwoNumbers()

// 4. Calculator:
// Write a function that takes three arguments num1, num2 & operator & compute the desired operation.
// Return and show the desired result in your browser.

// answer


// function calculator(num1, num2, operator) {
//   var a = Number(num1);
//   var b = Number(num2);
//   var result;

//   switch (operator) {
//     case "+":
//       result = a + b;
//       break;
//     case "-":
//       result = a - b;
//       break;
//     case "*":
//       result = a * b;
//       break;
//     case "/":
//       result = b !== 0 ? a / b : "Cannot divide by zero";
//       break;
//     case "%":
//       result = b !== 0 ? a % b : "Cannot divide by zero";
//       break;
//     default:
//       result = "Invalid operator";
//   }

//   document.write("Result (" + a + " " + operator + " " + b + "): " + result + "<br>");
//   return result;
// }

// var firstNum = prompt("Enter first number:");
// var operatorInput = prompt("Enter operator (+, -, *, /, %):");
// var secondNum = prompt("Enter second number:");


// calculator(firstNum, secondNum, operatorInput);

// 5. Write a function that squares its argument.

// answer


// function squareNumber(num) {
//   var square = num * num;
//   return square;
// }

// var userNum = Number(prompt("Enter a number to find its square:"));
// var answer = squareNumber(userNum);

// document.write("The square of " + userNum + " is " + answer + "<br>");

// 6. Write a function that computes factorial of a number.


// answer

// function factorial(num) {
//   if (num < 0 || isNaN(num)) {
// return "Invalid input";
//   }

//   var result = 1;
//   for (var i = 2; i <= num; i++) {
// result = result * i;
//   }

//   return result;
// }

// var userNum = Number(prompt("Enter a number to find its factorial:"));
// var ans = factorial(userNum);

// document.write("Factorial of " + userNum + " is: " + ans + "<br>");

// 7. Write a function that take start and end number as inputs & display counting in your browser.


// function displayCounting(start, end) {
//   var startNum = Number(start);
//   var endNum = Number(end);

//   if (start === null || end === null || start.trim() === "" || end.trim() === "" || isNaN(startNum) || isNaN(endNum)) {
// var msg = "Please enter valid numbers only (not alphabets or empty input)!";
// if (typeof document !== "undefined") {
//   document.write(msg + "<br>");
// }
// return msg;
//   }

//   let output = "";

//   if (startNum <= endNum) {
// for (let i = startNum; i <= endNum; i++) {
//   output += i + " ";
// }
//   } else {
// for (let i = startNum; i >= endNum; i--) {
//   output += i + " ";
// }
//   }

//   if (typeof document !== "undefined") {
// document.write(output.trim() + "<br>");
//   }
//   return output.trim();
// }

// var startingValue = prompt("Enter the starting value");
// var endingValue = prompt("Enter the ending value to see the counting");

// displayCounting(startingValue, endingValue);

// 8. Write a nested function that computes hypotenuse of a right angle triangle.
// Hypotenuse^2 = Base^2 + Perpendicular^2
// Take base and perpendicular as inputs.
// Outer function: calculateHypotenuse()
// Inner function: calculateSquare()


// answer

// function calculateHypotenuse(base, perpendicular) {
//   function calculateSquare(value) {
//     return value * value;
//   }

//   var baseSq = calculateSquare(Number(base));
//   var perpSq = calculateSquare(Number(perpendicular));
//   var hypotenuse = Math.sqrt(baseSq + perpSq);

//   return hypotenuse;
// }

// var baseInput = prompt("Enter the base of the right angle triangle:");
// var perpInput = prompt("Enter the perpendicular of the right angle triangle:");


// var result = calculateHypotenuse(baseInput, perpInput);
// document.write("Hypotenuse is: " + result + "<br>");



// 9. Write a function that calculates the area of a rectangle.
// A = width * height
// Pass width and height in following manner:
// i. Arguments as value
// ii. Arguments as variables

// function calculateArea(width, height) {
//   var area = width * height;
//   return area;
// }

// var userWidth = prompt("Enter width of rectangle:");
// var userHeight = prompt("Enter height of rectangle:");

// if (
//   userWidth === null ||
//   userHeight === null ||
//   userWidth.trim() === "" ||
//   userHeight.trim() === "" ||
//   isNaN(Number(userWidth)) ||
//   isNaN(Number(userHeight))
// ) {
//   document.write("Please enter valid numbers only for width and height!<br>");
// } else {
//   var widthNum = Number(userWidth);
//   var heightNum = Number(userHeight);


//   var areaByValue = calculateArea(10, 5);
//   document.write("Area (Arguments as value 10, 5): " + areaByValue + "<br>");


//   var areaByVariable = calculateArea(widthNum, heightNum);
//   document.write("Area (Arguments as variables): " + areaByVariable + "<br>");
// }

// 10. Write a JavaScript function that checks whether a passed string is palindrome or not?
// A palindrome is word, phrase, or sequence that reads the same backward as forward, e.g., madam.


// function isPalindrome(str) {
//   var cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//   var reversed = cleaned.split("").reverse().join("");
//   return cleaned === reversed;
// }

// var userInput = prompt("Enter a word or phrase to check if it is a palindrome:");

// if (userInput === null || userInput.trim() === "") {
//   document.write("Please enter some text!<br>");
// } else {
//   var result = isPalindrome(userInput);

//   if (result) {
//     document.write('"' + userInput + '" is a palindrome.<br>');
//   } else {
//     document.write('"' + userInput + '" is NOT a palindrome.<br>');
//   }
// }

// 11. Write a JavaScript function that accepts a string as a parameter and
// converts the first letter of each word of the string in upper case.
// EXAMPLE STRING : 'the quick brown fox'
// EXPECTED OUTPUT : 'The Quick Brown Fox'

// answer





// function capitalizeWords(str) {
    // return str
        // .split(" ")
        // .map(function (word) {
            // return word.length > 0 ? word[0].toUpperCase() + word.slice(1) : "";
        // })
        // .join(" ");
// }

// var userText = prompt("Enter a sentence (e.g., the quick brown fox):");

// if (userText === null || userText.trim() === "") {
    // document.write("Apko sentence likhna tha! Khali input allowed nahi hai.<br>");
// } else if (/\d/.test(userText)) {
    // document.write("Apko sentence likhna tha! Numbers allowed nahi hain.<br>");
// } else if (!/^[A-Za-z\s]+$/.test(userText)) {
    // document.write("Apko sentence likhna tha! special characters allowed hain.<br>");
// } else {
    // var result = capitalizeWords(userText);
    // document.write("Original: " + userText + "<br>");
    // document.write("Converted: " + result + "<br>");
// }

// 12. Write a JavaScript function that accepts a string as a parameter and
// find the longest word within the string.
// EXAMPLE STRING : 'Web Development Tutorial'
// EXPECTED OUTPUT : 'Development'


// function findLongestWord(str) {
//   var words = str.split(/\s+/);
//   var longest = "";

//   for (var i = 0; i < words.length; i++) {
    // var cleanWord = words[i].replace(/[^a-zA-Z0-9]/g, "");
    // if (cleanWord.length > longest.length) {
    //   longest = cleanWord;
    // }
//   }

//   return longest;
// }

// var userSentence = prompt("Enter a sentence to find the longest word (e.g., Web Development Tutorial):");

// if (userSentence === null || userSentence.trim() === "") {
//   document.write("Please enter a valid sentence!<br>");
// } else {
//   var longestWord = findLongestWord(userSentence);
//   document.write("Original String: " + userSentence + "<br>");
//   document.write("Longest Word: " + longestWord + "<br>");
// }

// 13. Write a JavaScript function that accepts two arguments, a string and a letter and
// the function will count the number of occurrences of the specified letter within the string.
// Sample arguments : 'JSResourceS.com', 'o'



// function countOccurrences(str, letter) {
//   var count = 0;
//   for (var i = 0; i < str.length; i++) {
//     if (str[i] === letter) {
//       count++;
//     }
//   }
//   return count;
// }

// var inputStr = prompt("Enter a string (e.g., JSResourceS.com):");
// var inputLetter = prompt("Enter a single letter to count (e.g., o):");

// if (
//   inputStr === null ||
//   inputLetter === null ||
//   inputStr.trim() === "" ||
//   inputLetter.length !== 1
// ) {
//   document.write("Please enter a valid string and a single character/letter!<br>");
// } else {
//   var occurrences = countOccurrences(inputStr, inputLetter);
//   document.write("String: " + inputStr + "<br>");
//   document.write("Letter: '" + inputLetter + "'<br>");
//   document.write("Occurrences: " + occurrences + "<br>");
// }

// 14. The Geometrizer
// Create 2 functions that calculate properties of a circle, using the definitions here.
// Create a function called calcCircumference:
// - Pass the radius to the function.
// - Calculate the circumference based on the radius, and output "The circumference is NN".
// Create a function called calcArea:
// - Pass the radius to the function.
// - Calculate the area based on the radius, and output "The area is NN".
// Circumference of circle = 2 * pi * r
// Area of circle = pi * r^2


// answer

// function calcCircumference(radius) {
//   var circumference = 2 * Math.PI * radius;
//   document.write("The circumference is " + circumference.toFixed(2) + "<br>");
//   return circumference;
// }

// function calcArea(radius) {
//   var area = Math.PI * radius * radius;
//   document.write("The area is " + area.toFixed(2) + "<br>");
//   return area;
// }

// var userRadius = prompt("Enter the radius of the circle:");

// if (
//   userRadius === null ||
//   userRadius.trim() === "" ||
//   isNaN(Number(userRadius)) ||
//   Number(userRadius) <= 0
// ) {
//   document.write("Please enter a valid positive number for radius!<br>");
// } else {
//   var radiusNum = Number(userRadius);
//   calcCircumference(radiusNum);
//   calcArea(radiusNum);
// }


//chapter 35-38 Ends here

//chapter 39-42 starts here



// ==========================================
// QUESTION 1
// Custom function to calculate power (a, b)
// ==========================================

// function power(a, b) {
//     var result = 1;

//     for (var i = 1; i <= b; i++) {
//         result = result * a;
//     }

//     return result;
// }

// var a = +prompt("Enter base number:");
// var b = +prompt("Enter power:");

// alert("Answer: " + power(a, b));


// ==========================================
// QUESTION 2
// Check whether a year is leap year or not
// ==========================================

// function checkLeapYear(year) {

//     if (year % 400 === 0) {
//         return "Leap Year";
//     }
//     else if (year % 100 === 0) {
//         return "Not a Leap Year";
//     }
//     else if (year % 4 === 0) {
//         return "Leap Year";
//     }
//     else {
//         return "Not a Leap Year";
//     }
// }

// var year = +prompt("Enter a year:");

// alert(checkLeapYear(year));


// ==========================================
// QUESTION 3
// Calculate area of triangle using 2 functions
// ==========================================

// function calculateS(a, b, c) {
//     var S = (a + b + c) / 2;
//     return S;
// }

// function calculateArea(a, b, c) {

//     var S = calculateS(a, b, c);

//     var area = Math.sqrt(
//         S * (S - a) * (S - b) * (S - c)
//     );

//     return area;
// }

// var sideA = +prompt("Enter first side:");
// var sideB = +prompt("Enter second side:");
// var sideC = +prompt("Enter third side:");

// var triangleArea = calculateArea(sideA, sideB, sideC);

// alert("Area of Triangle: " + triangleArea);


// ==========================================
// QUESTION 4
// Average and percentage using 3 functions
// ==========================================

// function calculateAverage(m1, m2, m3) {

//     var total = m1 + m2 + m3;

//     var average = total / 3;

//     return average;
// }

// function calculatePercentage(m1, m2, m3) {

//     var obtainedMarks = m1 + m2 + m3;

//     var totalMarks = 300;

//     var percentage = (obtainedMarks / totalMarks) * 100;

//     return percentage;
// }

// function mainFunction() {

//     var marks1 = +prompt("Enter marks of subject 1:");
//     var marks2 = +prompt("Enter marks of subject 2:");
//     var marks3 = +prompt("Enter marks of subject 3:");

//     var average = calculateAverage(marks1, marks2, marks3);

//     var percentage = calculatePercentage(marks1, marks2, marks3);

//     alert("Average: " + average);

//     alert("Percentage: " + percentage + "%");
// }

// mainFunction();


// ==========================================
// QUESTION 5
// Custom indexOf function for single character
// ==========================================

// function customIndexOf(text, character) {

//     for (var i = 0; i < text.length; i++) {

//         if (text.charAt(i) === character) {
//             return i;
//         }
//     }

//     return -1;
// }

// var text = prompt("Enter a word or sentence:");

// var character = prompt("Enter a character to find:");

// var result = customIndexOf(text, character);

// alert("Character index: " + result);


// ==========================================
// QUESTION 6
// Delete all vowels from a sentence
// ==========================================

// function removeVowels(sentence) {

//     var result = "";

//     for (var i = 0; i < sentence.length; i++) {

//         var character = sentence.charAt(i);

//         if (
//             character !== "a" &&
//             character !== "e" &&
//             character !== "i" &&
//             character !== "o" &&
//             character !== "u" &&
//             character !== "A" &&
//             character !== "E" &&
//             character !== "I" &&
//             character !== "O" &&
//             character !== "U"
//         ) {

//             result = result + character;

//         }
//     }

//     return result;
// }

// var sentence = prompt("Enter a sentence (maximum 25 characters):");

// alert("Sentence without vowels: " + removeVowels(sentence));


// ==========================================
// QUESTION 7
// Count two vowels in succession using switch
// ==========================================

// function countVowels(sentence) {

//     var count = 0;

//     for (var i = 0; i < sentence.length - 1; i++) {

//         var pair = sentence.charAt(i) + sentence.charAt(i + 1);

//         switch (pair) {

//             case "aa":
//             case "ae":
//             case "ai":
//             case "ao":
//             case "au":

//             case "ea":
//             case "ee":
//             case "ei":
//             case "eo":
//             case "eu":

//             case "ia":
//             case "ie":
//             case "ii":
//             case "io":
//             case "iu":

//             case "oa":
//             case "oe":
//             case "oi":
//             case "oo":
//             case "ou":

//             case "ua":
//             case "ue":
//             case "ui":
//             case "uo":
//             case "uu":

//                 count++;
//                 break;
//         }
//     }

//     return count;
// }

// var sentence = prompt("Enter a sentence:");

// var totalVowels = countVowels(sentence.toLowerCase());

// alert("Total successive vowel pairs: " + totalVowels);


// ==========================================
// QUESTION 8
// Convert distance into meters, feet,
// inches and centimeters using 4 functions
// ==========================================

// function convertToMeters(km) {

//     return km * 1000;
// }

// function convertToFeet(km) {

//     return km * 3280.84;
// }

// function convertToInches(km) {

//     return km * 39370.1;
// }

// function convertToCentimeters(km) {

//     return km * 100000;
// }

// var distance = +prompt("Enter distance in kilometers:");

// alert("Meters: " + convertToMeters(distance));

// alert("Feet: " + convertToFeet(distance));

// alert("Inches: " + convertToInches(distance));

// alert("Centimeters: " + convertToCentimeters(distance));


// ==========================================
// QUESTION 9
// Calculate overtime pay of employees
// Rs. 12 per hour above 40 hours
// ==========================================

// var employees = +prompt("Enter number of employees:");

// for (var i = 1; i <= employees; i++) {

//     var hours = +prompt("Enter working hours of employee " + i + ":");

//     var overtimePay = 0;

//     if (hours > 40) {

//         var overtimeHours = hours - 40;

//         overtimePay = overtimeHours * 12;

//     }

//     alert(
//         "Employee " + i +
//         "\nOvertime Pay: Rs. " + overtimePay
//     );
// }


// ==========================================
// QUESTION 10
// Calculate currency notes of 100, 50 and 10
// ==========================================

// var amount = +prompt("Enter amount in hundreds:");

// var hundredNotes = Math.floor(amount / 100);

// var remainingAmount = amount % 100;

// var fiftyNotes = Math.floor(remainingAmount / 50);

// remainingAmount = remainingAmount % 50;

// var tenNotes = Math.floor(remainingAmount / 10);

// alert(
//     "100 Notes: " + hundredNotes +
//     "\n50 Notes: " + fiftyNotes +
//     "\n10 Notes: " + tenNotes
// );

//chapter 39-42 Ends here