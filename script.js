

console.log("Task1---Employee Registration");

let employeeName = "Ashwin";
const employeeID = "STK-26-2986";
const employeeDepartment = "Development";
let salary = 30000;
let ispermanentEmployee = true;

console.log("Employee Details");
console.log(`Name: ${employeeName}`);
console.log(`ID: ${employeeID}`);
console.log(`Department: ${employeeDepartment}`);
console.log(`Salary: ${salary}`);
console.log(`Permanent Employee: ${ispermanentEmployee}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task2----Employee Skills");

let skills = ["JavaScript", "Python", "Java", "C++","SQL", "HTML", "CSS", "React", "Node.js"];

console.log(`First Skill: ${skills[0]}`);
console.log(`Third Skill: ${skills[2]}`);
console.log(`Last Skill: ${skills[skills.length-1]}`);
console.log(`All Skills: ${skills}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task3--- Company Object");

let company = {
    compaanyName : "Stackly",
    location : "Salem",
    empoloyees : 100,
    technologies : ["JavaScript", "Python", "Java", "C++","SQL", "HTML", "CSS", "React", "Node.js"],
};

console.log("Company Details");
console.log(`Company Name : ${company.compaanyName}`);
console.log(`Location : ${company.location}`);
console.log(`Second Technology : ${company.technologies[1]}`);
console.log(`Technologies : ${company.technologies}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task4---Salary Calculator");

let basicSalary = 30000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.1;
let netSalary = totalSalary - tax;

console.log(`Total Salary : ${totalSalary}`);
console.log(`Tax : ${tax}`);
console.log(`Net Salary : ${netSalary}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task5---Attendance Checker");

let attendance = 92;
(attendance >=75) ? console.log("Eligible for Exam"): console.log("Not Eligible for Exam");

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task6---Login Verification");

let username = "admin";
let password = "12345";

(username === " admin" && password === "12345") ? console.log("Login Successful") : console.log("Login Failed");

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task7--- Product Billing");

let productName ="Mobile";
let productPrice = 15000;
let quantity = 2;
let totalCost = productPrice * quantity;

console.log(`Product Name : ${productName}`);
console.log(`Product Price : ${productPrice}`);
console.log(`Quantity : ${quantity}`);
console.log(`Total Cost : ${totalCost}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task8--- Increment & Decrement");

let visitors = 100;
console.log(`Initial Visitors : ${visitors}`);

++visitors; // +1+100 = 101 
console.log(`pre-Increment Visitors : ${visitors}`);

visitors++;//  here it is 101 when i call next time it will add 101+1 = 102
console.log(`post-Increment Visitors : ${visitors}`);

--visitors; // -1+102 = 101
console.log(`pre-Decrement Visitors : ${visitors}`);

visitors--; // here also it is 101 when i call next time it will decrease 101-1 =  100
console.log(`post-Decrement Visitors : ${visitors}`);

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task9---  Comparison Checker");

console.log(10 == "10"); // == operator compares values so it returns true

console.log(10 === "10"); // === operator compares both value and type so it returns false 

console.log(20 != "20"); //- != operator compares values so it returns false

console.log(20 !== "20");//- !== operator compares both value and type so it returns true

console.log(5 < 10); // true

console.log(15 >= 20); // false

console.log(100 <= 100); //true

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
console.log("Task10---User Interaction");

alert("Welcome to Stackly Employee Portal");

let employeeName2 = prompt("Employee Name");
let employeeAge2 = prompt("Employee Age");

let joinCompany = confirm("Do you want to join our company?");

(joinCompany===true)? alert(`Welcome ${employeeName2}!`): alert("Thank You");


console.log("--------------------------------------------------");
console.log("--------------------------------------------------");



console.log("Final Task--- Mini Employee Portal");

let EmployeeObject = {
    name : "Ashwin",
    id : "STK-26-2986",
    company : "Stackly IT",
    department : "Development",
    experience : 1,
    skills : ["JavaScript",  "Java","SQL", "HTML", "CSS", "React","SpringBoot"],
    salary : 40000,
    location : "Salem",
}   


let LoginUserName = "Ashwin";
let pass = "1234";

let loginstatus = (LoginUserName === EmployeeObject.name && pass === "1234") ? "Success" : "Failed";

let AttendancePercentage = 98;

let EligibilityStatus = (AttendancePercentage >= 75) ? "Eligible for Exam" : "Not Eligible for Exam";

let Bonus = 5000;
let TotalSalary = EmployeeObject.salary + Bonus;

console.log("========================================");
console.log("EMPLOYEE PORTAL");
console.log("========================================");

console.log(`Employee Name : ${EmployeeObject.name}`);
console.log(`Employee ID : ${EmployeeObject.id}`);
console.log(`Department : ${EmployeeObject.department}`);   
console.log(`Experience : ${EmployeeObject.experience} months`);
console.log(`Salary : ${EmployeeObject.salary}`);
console.log(`Bonus : ${Bonus}`);
console.log(`Total Salary : ${TotalSalary}`);
console.log(`Skills : ${EmployeeObject.skills}`);
console.log(`Attendance Percentage : ${AttendancePercentage}%`);
console.log(`login status : ${loginstatus}`);
console.log(`Eligibility Status : ${EligibilityStatus}`);
console.log(`Company : ${EmployeeObject.company}`);
console.log(`Location : ${EmployeeObject.location}`);









