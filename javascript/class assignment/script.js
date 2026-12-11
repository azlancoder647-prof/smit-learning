// question 1 Answer

// var age = prompt("Enter your age");


// var studentAge = Number(age)

// if (studentAge >= 18){
//     console.log("you are eligible");
// } else{
//     console.log("you are not eligible");
// }

// question 2 Answer


// var fullName = "muhammad hasan ashraf";

// console.log("name ko uppercase kr dia hn "fullName.toUpperCase);

// console.log("fullName ki length hn "fullName.length);

// console.log( "hasan mil gya is lye yeh a raha hn "fullName.includes("hasan"));


// question 3 Answer


// let number = 10;

// if (number === 0) {
//     console.log("Zero");
// } else {
//     if (number > 0) {
//         console.log("Positive");
//     } else {
//         console.log("Negative");
//     }

//     if (number % 2 === 0) {
//         console.log("Even");
//     } else {
//         console.log("Odd");
//     }
// }

// question 4 Answer

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

// question 5 Answer


// var arr = ["Ali", "Ahmed", "Sara", "Usman"];

// var pushstudent =arr.push("azlan");

// arr.shift()

// console.log(arr);

// console.log(arr.length);


// question 6 Answer



// function calculateGrade(marks) {
//     if (marks >= 80) {
//         console.log("A Grade");
//     } 
//     else if (marks >= 70) {
//         console.log("B Grade");
//     } 
//     else if (marks >= 60) {
//         console.log("C Grade");
//     } 
//     else if (marks >= 50) {
//         console.log("D Grade");
//     } 
//     else {
//         console.log("Fail");
//     }
// }
// calculateGrade(85);
// calculateGrade(75);
// calculateGrade(65);
// calculateGrade(55);
// calculateGrade(40);


// question 7 Answer

// let numbers = [10, 25, 30, 45, 50, 65, 70];

// let sum = 0;


// for (let i = 0; i < numbers.length; i++) {

    
//     if (numbers[i] > 30) {
//         console.log(numbers[i]);
//     }


//     sum = sum + numbers[i];
// }

// let average = sum / numbers.length;

// console.log("Total Sum:", sum);
// console.log("Average:", average); 




// question 8 Answer


// let str = "javascript";
// let vowels = 0;


// for (let i = 0; i < str.length; i++) {

    
//     console.log(str[i]);

    
//     if (
//         str[i] === "a" ||
//         str[i] === "e" ||
//         str[i] === "i" ||
//         str[i] === "o" ||
//         str[i] === "u"
//     ) {
//         vowels++;
//     }
// }


// console.log("Total Vowels:", vowels);


// question 9 Answer


// let numbers = [12, 45, 7, 89, 34, 2, 56];

// let largest = numbers[0];
// let smallest = numbers[0];


// for (let i = 0; i < numbers.length; i++) {

    
//     if (numbers[i] > largest) {
//         largest = numbers[i];
//     }


//     if (numbers[i] < smallest) {
//         smallest = numbers[i];
//     }
// }

// console.log("Largest Number:", largest);
// console.log("Smallest Number:", smallest);