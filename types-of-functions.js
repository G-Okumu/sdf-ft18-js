// function declaration
// hoisting => calling something before it is defined.

// javascript compiled and interpreted.

// memory compilation, parsing => tokens 
// execution phase, the tokens are recollected and this is where interpretetion happens


printName("George");

function printName(name){
    console.log(name);
}


// fn expression
// when to use:
// 1. pass a fn as a value
// not hoisted.

console.log(calculateTotal); // executed before value assignment.

var calculateTotal = function(price, quantity){
    return price*quantity;
};



/**
 * Function declaration use cases:
 * - used for reusable b/s logic
 * - 
 * Function expression use cases:
 * - When you want to treat funs as data/values to a variable.
 */