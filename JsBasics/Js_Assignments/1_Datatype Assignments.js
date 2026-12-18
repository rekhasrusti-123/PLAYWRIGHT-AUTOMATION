/*1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.*/
console.log("*****Assignemnt 1: Create variables for the following values and identify their datatype*****")

let price=25;
console.log(("price of product is "+price));
console.log(typeof price);

let language="JavaScript";
console.log("programming language is "+language);
console.log(typeof language);

let isenabled=true;
console.log("is login button enabled ?:"+isenabled);
console.log(typeof isenabled);

let accountnumber;
console.log("accountnumber is "+accountnumber);
console.log(typeof accountnumber);

let contact=null;
console.log("contact is "+contact);
console.log(typeof contact);

let TotalPrice=123.45;
console.log("TotalPrice of cart items is "+TotalPrice);
console.log(typeof TotalPrice);

let bignumber=12345678901234567890n;
console.log("value is "+bignumber);
console.log(typeof bignumber);

let invoice=Symbol("id");
console.log("value of invoice is ",invoice);
console.log(typeof invoice);


/*2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables */

console.log("*****Assignemnt 2: Create Variables of Different Datatypes and Print all variables*****")

const Productname="iPhone 18 Pro Max";
console.log("product name is "+Productname);

const ProductID=6566;
console.log("product ID is "+ProductID);
 
const isavailable=true;
console.log("is prodcust available in stock?: "+isavailable);

let releasedate;
console.log("releasedate is :"+releasedate);

let orderqty=null;
console.log("order quantity is "+orderqty);


let maxprice=17999030308944n;
console.log("max price is "+maxprice);

let picture=Symbol("apple");
console.log(picture);

let Empdetails={

    Name:"Samarth Arya",
    age: 22,
    salary:6000000,
    isEligibleForBonus:true,

}
console.log(Empdetails);


/*
3. Predict the Output
Without running the code, predict the output:
console.log(typeof 100);
console.log(typeof "100");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 100n);*/

console.log("*****Assignemnt 3: Predict the Output*****")

console.log(typeof 100); //number
console.log(typeof "100");//string
console.log(typeof true);// boolean
console.log(typeof undefined);//undefined
console.log(typeof null);//object
console.log(typeof 100n);//bigint

/*
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.*/

console.log("*****Assignemnt 4: Create variables to store*****")

let StudentName="Diya Aaradhya";
let Age=18;
let Percentage=92.9;
let IscourseCompleted=true;
let Grade= 12;

console.log(typeof StudentName);
console.log(typeof Age);
console.log(typeof Percentage);
console.log(typeof IscourseCompleted);
console.log(typeof Grade);

/*
5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
Then answer:
1. What is the difference between undefined and null?
2. What does typeof userName return?
3. What does typeof userEmail return?
4. Why is typeof null considered unusual in JavaScript?*/

console.log("*****Assignemnt 5: Answer the following*****")

let userName;
let userEmail = null;
console.log("Username is "+userName);
console.log(typeof userName);

console.log("UserEmail is "+userEmail);
console.log(typeof userEmail);


console.log("*****Assignemnt 5: difference between undefined and null*****")

/* 
1. What is the difference between undefined and null?
Answer:
undefined: variable has been declared and value is not yet assigned and Typeof is "undefined"
Null: variable has been declared and value is to "null" intentionally and Typeof is "Object"

2. What does typeof userName return?
Answer:
typeof userName return "undefined"


3. What does typeof userEmail return?
Answer:
typeof userName return "null"




4. Why is typeof null considered unusual in JavaScript?
Answer: even though null is primitive the typeof null returns "object" due to legacy bug from 
javascript's first implimentation, this featue is retailed for backward compatibilty, 
fixing would impact the existing functionality or code.*/
