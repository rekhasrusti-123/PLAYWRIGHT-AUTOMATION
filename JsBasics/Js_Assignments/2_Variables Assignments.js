/*
Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.
*/

//Q1.
var a = 10;
var a = 20;
console.log(a);//20,
//answer would be 20 because reassignmnet allowed for var type


//Q2.
let a = 10;
a = 20;
console.log(a);//20
//answer would be 20 because reassignmnet allowed for let type

//Q3.
const a = 10;
a = 20;
console.log(a);//TypeError: Assignment to constant variable.
//reassignment not allowed for const type

//Q4.
console.log(a);
var a = 100;//undefined
//answer would be undefined because var is fully hoisted

//Q5.
console.log(a);
let a = 100;//ReferenceError: Cannot access 'a' before initialization
//let type is hoisted but let variable declare in TDZ, if we try to access variable before declation then it gives refeence error


//Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);//20
//var type has both global and functional scope

//Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);//20
}
console.log(x);//10
// because let has global and blocked scope

//Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);//Neha



//Part 2: Understand Variable Scope

//Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();

/*Identify which variables are:
- Global scope variables- a,b,c,
- Function scope variables-d
- Block scope variables-e,f
*/


//Q10.
let a = 100;
function test() 
{
    let a = 200;
    console.log(a);//200
}
test();
console.log(a);//100

/*Explain variable shadowing
Variable shadowing means if any local variable declared inside a function or block has the exact
same name as a global variable in an global scope then the local variable temporarily hides (shadows)
the global variable.
*/



//Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);//10
    console.log(b);//ReferenceError: b is not defined
    console.log(c);//ReferenceError: b is not defined
}
demo();

/*Identify which statements execute successfully and which produce errors.
Ans:console.log(a) - execute successfully because var has global scope.
console.log(b) and console.log(b) - will get reference error because both let and const have block scope
hence cannot access b and c outside the block.
*/


//Q12.
var x = 10;
function outer() 
{
    var y = 20;
    function inner() 
    {
        var z = 30;
        console.log(x);//10
        console.log(y);//20
        console.log(z);//30
    }

    inner();
}

outer();


//Part 3: Find the Error

//Q13.Identify and correct the error.


let a = 10;
let a = 20;

console.log(a);//SyntaxError: Identifier 'a' has already been declared

//corrected code- reclaration is not allowed for let type so removed let
let a = 10;
 a = 20;

console.log(a);//20



//Q14. Identify and correct the error.

//const name;//syntax error, const' declarations must be initialized
//name = "Priyanka";

//console.log(name);

//corrected code - for const type value must be initialized on at the bigining

const name1="Priyanka";
console.log(name1);


//Q15. Identify and correct the error.

const age = 30;

console.log(age);


//Q16.Identify and correct the error.
/*var x = 10;

function test() 
{
    let x = 20;//syntax error
    var x = 30;//syntax error
}

test();
*/
 //corrected code
var x = 10;

function test() 
{
    let y = 20;
    var x = 30;

    console.log(y);//20
    console.log(x);//30
}

test();
