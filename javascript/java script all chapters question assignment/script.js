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