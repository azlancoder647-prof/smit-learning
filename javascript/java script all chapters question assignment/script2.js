//chapter 41-42 starts here

// isme 41 to 60 tk hn js ke Q/A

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

//chapter 41-42 Ends here