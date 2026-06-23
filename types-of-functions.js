// function declaration
// hoisting => calling something before it is defined.

// javascript compiled and interpreted.

// memory compilation, parsing => tokens 
// execution phase, the tokens are recollected and this is where interpretetion happens


// printName("George");

function printName(name) {
    console.log(name);
}


// fn expression
// when to use:
// 1. pass a fn as a value
// not hoisted.

// console.log(calculateTotal); // executed before value assignment.

var calculateTotal = function (price, quantity) {
    return price * quantity;
};



/**
 * Function declaration use cases:
 * - used for reusable b/s logic
 * - 
 * Function expression use cases:
 * - When you want to treat funs as data/values to a variable.
 */


// Arrow Function

// first way
const printName1 = () => {
    return "Branis";
}

console.log(printName1());

const printName2 =  () => "Jill"; // implicit return

console.log(printName2());

// IIFE - Immediatly Invoked Function Expression
// - 

(function () {
    console.log("Application Started");
})()


// Call back function

// normal fn

function processPayment(anotherFn){
    // say payment process started
    console.log("Payment Process Started.");
    anotherFn();

}

// log that payment is successful
// a callback fn
// we are going to use it as an argument to another fn
function logPaymentSuccessful(){
    console.log("Payment successful");
}

processPayment(logPaymentSuccessful);

// anonymous => is fn without a name
// function greetMe(greetings){
//     console.log(greetings);
// }

const greetMe = function (greetings){
    console.log(greetings);
}

greetMe("Hello");

// use map method to create an array of multiples of 2 from the given array

let numbers = [4, 7, 9, 10];

let multiplesOfTwo = numbers.map(function(a){
    return a * 2;
})

console.log(multiplesOfTwo);

// Map
// filter
// find
// reduce

// Named fn Expression

const add = function addNumbers(){
    console.log(3+6);   
}

// anonymous fn expression
const sub = function(){
    console.log(6 - 6);   
}

// anonymous fn expression
const greet1 = function(name) {console.log(name)};

greet1("Hello hiii")

