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

//chapter 43-48 Starts here

// Question 1
// Show an alert box on click on a link.

// document.body.innerHTML += `
//     <h2>Question 1</h2>

//     <a href="#" onclick="showAlert(); return false;">
//         Click Here
//     </a>

//     <hr>
// `;

// function showAlert() {
//     alert("Hello! You clicked the link.");
// }



// Question 2
// Display mobile images.
// Show alert when user clicks on an image.

// document.body.innerHTML += `
//     <h2>Question 2</h2>

//     <h3>Mobile Phone Lookup</h3>

//     <img src="mobile1.jpg" width="150"
//     onclick="purchaseMobile()">

//     <img src="mobile2.jpg" width="150"
//     onclick="purchaseMobile()">

//     <img src="mobile3.jpg" width="150"
//     onclick="purchaseMobile()">

//     <img src="mobile4.jpg" width="150"
//     onclick="purchaseMobile()">

//     <hr>
// `;

// function purchaseMobile() {
//     alert("Thanks for purchasing a phone from us.");
// }



// Question 3
// Display 10 student records.
// Delete entire row when delete button is clicked.

// document.body.innerHTML += `
//     <h2>Question 3</h2>

//     <table border="1" cellpadding="10">

//         <thead>
//             <tr>
//                 <th>Index</th>
//                 <th>Name</th>
//                 <th>Class</th>
//                 <th>Action</th>
//             </tr>
//         </thead>

//         <tbody id="studentTable"></tbody>

//     </table>

//     <hr>
// `;

// var names = [
//     "Jhone",
//     "Doe",
//     "Mark",
//     "James",
//     "Ali",
//     "Ahmed",
//     "Hamza",
//     "Hassan",
//     "Usman",
//     "Bilal"
// ];

// var classes = [
//     10, 9, 10, 8, 9,
//     10, 8, 9, 10, 8
// ];

// var studentTable = document.getElementById("studentTable");

// for (var i = 0; i < names.length; i++) {

//     studentTable.innerHTML += `
//         <tr>
//             <td>${i}</td>
//             <td>${names[i]}</td>
//             <td>${classes[i]}</td>
//             <td>
//                 <button onclick="deleteRow(this)">
//                     Delete
//                 </button>
//             </td>
//         </tr>
//     `;
// }

// function deleteRow(button) {
//     button.parentNode.parentNode.remove();
// }



// Question 4
// Change image on mouseover.
// Restore first image on mouseout.

// document.body.innerHTML += `
//     <h2>Question 4</h2>

//     <img src="image1.jpg"
//     width="300"
//     onmouseover="changeImage(this)"
//     onmouseout="restoreImage(this)">

//     <hr>
// `;

// function changeImage(image) {
//     image.src = "image2.jpg";
// }

// function restoreImage(image) {
//     image.src = "image1.jpg";
// }



// Question 5
// Increase and decrease counter.

// document.body.innerHTML += `
//     <h2>Question 5</h2>

//     <h1 id="counter">0</h1>

//     <button onclick="increaseCounter()">
//         Increase
//     </button>

//     <button onclick="decreaseCounter()">
//         Decrease
//     </button>

//     <hr>
// `;

// var count = 0;

// function increaseCounter() {

//     count++;

//     document.getElementById("counter").innerText = count;

// }

// function decreaseCounter() {

//     count--;

//     document.getElementById("counter").innerText = count;

// }

//chapter 43-48 Ends here

//chapter 49-52 Starts here

// Question 1
// Create signup form.
// Display form data after submission.

// document.body.innerHTML += `
//     <h2>Signup Form</h2>

//     <form onsubmit="signup(event)">

//         <input type="text"
//         id="signupName"
//         placeholder="Enter Name"
//         required>

//         <br><br>

//         <input type="email"
//         id="signupEmail"
//         placeholder="Enter Email"
//         required>

//         <br><br>

//         <input type="password"
//         id="signupPassword"
//         placeholder="Enter Password"
//         required>

//         <br><br>

//         <button type="submit">
//             Sign Up
//         </button>

//     </form>

//     <h3>Signup Data</h3>

//     <div id="signupResult"></div>

//     <hr>
// `;

// function signup(event) {

//     event.preventDefault();

//     var name = document.getElementById("signupName").value;

//     var email = document.getElementById("signupEmail").value;

//     var password = document.getElementById("signupPassword").value;

//     document.getElementById("signupResult").innerText =
//         "Name: " + name +
//         "\nEmail: " + email +
//         "\nPassword: " + password;

// }



// Question 2
// Show full details on Read More button.

// document.body.innerHTML += `
//     <h2>Item Details</h2>

//     <h3>JavaScript Course</h3>

//     <p>
//         JavaScript is a programming language used
//         to make websites interactive.

//         <span id="moreDetails" style="display: none;">

//             JavaScript is used to create dynamic content,
//             handle events, validate forms, and update
//             HTML elements without reloading the page.

//         </span>
//     </p>

//     <button id="readButton" onclick="readMore()">
//         Read More
//     </button>

//     <hr>
// `;

// function readMore() {

//     var details = document.getElementById("moreDetails");

//     var button = document.getElementById("readButton");

//     if (details.style.display === "none") {

//         details.style.display = "inline";

//         button.innerText = "Read Less";

//     } else {

//         details.style.display = "none";

//         button.innerText = "Read More";

//     }

// }



// Question 3
// Add student details using form.
// Delete and edit student records.

// document.body.innerHTML += `
//     <h2>Student Registration</h2>

//     <form onsubmit="addStudent(event)">

//         <input type="text"
//         id="studentName"
//         placeholder="Student Name"
//         required>

//         <input type="number"
//         id="studentClass"
//         placeholder="Student Class"
//         required>

//         <button type="submit">
//             Add Student
//         </button>

//     </form>

//     <br>

//     <table border="1" cellpadding="10">

//         <thead>
//             <tr>
//                 <th>Name</th>
//                 <th>Class</th>
//                 <th>Delete</th>
//                 <th>Edit</th>
//             </tr>
//         </thead>

//         <tbody id="newStudentTable"></tbody>

//     </table>

//     <br>

//     <form id="editForm"
//     style="display: none;"
//     onsubmit="updateStudent(event)">

//         <h3>Edit Student</h3>

//         <input type="text" id="editName" required>

//         <input type="number" id="editClass" required>

//         <button type="submit">
//             Update Student
//         </button>

//     </form>
// `;

// var selectedRow;

// function addStudent(event) {

//     event.preventDefault();

//     var name = document.getElementById("studentName").value;

//     var studentClass = document.getElementById("studentClass").value;

//     var table = document.getElementById("newStudentTable");

//     var row = table.insertRow();

//     row.insertCell(0).innerText = name;

//     row.insertCell(1).innerText = studentClass;

//     row.insertCell(2).innerHTML = `
//         <button onclick="deleteStudent(this)">
//             Delete
//         </button>
//     `;

//     row.insertCell(3).innerHTML = `
//         <button onclick="editStudent(this)">
//             Edit
//         </button>
//     `;

//     event.target.reset();

// }


// function deleteStudent(button) {

//     var row = button.parentNode.parentNode;

//     row.remove();

//     if (row === selectedRow) {
//         document.getElementById("editForm").style.display = "none";
//     }

// }


// function editStudent(button) {

//     selectedRow = button.parentNode.parentNode;

//     document.getElementById("editName").value =
//         selectedRow.cells[0].innerText;

//     document.getElementById("editClass").value =
//         selectedRow.cells[1].innerText;

//     document.getElementById("editForm").style.display = "block";

// }


// function updateStudent(event) {

//     event.preventDefault();

//     var name = document.getElementById("editName").value;

//     var studentClass = document.getElementById("editClass").value;

//     selectedRow.cells[0].innerText = name;

//     selectedRow.cells[1].innerText = studentClass;

//     document.getElementById("editForm").style.display = "none";

// }

//chapter 49-52 Ends here