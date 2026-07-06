
// Functions in js are treated as first class.
// Why ? 

/**
 * They can be stored as a value to variable
 * They can be returned as a value within other fns.
 * They can be stored within arrays/objects as data.
 * They can also be passed as argument to other fns.
 */




let array_l = [function add(num_a, num_b){},]


// High order fn => is a fn that accepts other fns and can return a fn.
// A fn that works with other fns.


function greet(){
    console.log("Hello World");
}

// High-order fn
function execute(fn){
    return fn();
}

execute(greet);

// High -order fn
function multiplier(number){
    return function (){
        return number * 2;
    }
}

// let result = multiplier(5); // saving the returned  fn as a value to result, so result contains the return fn
// result();

// multiplier(5)() // will execute the result if its a fn

console.log(multiplier(5)()); // you are not executing the returned function




// student, teachers, parents.

/// designed to create a login function for this portal.

// function loginTeachers(){
//     // login as teacher, successfull
//     // Teachers dashboard

// }

// function loginStudents(){
//       // login as student, successfull
//     // Student dashboard

// }

// function loginParent(){
//       // login as parent, successfull
//     // Parent dashboard

// }

function login(usertype, fn_to_show_dashboards){

    if(usertype === "parent"){
        //show fn_to_show_dashboards but parent dashboard
    }

     if(usertype === "student"){
        //show fn_to_show_dashboards but student dashboard
    }

    if(usertype === "teachers"){
        //show fn_to_show_dashboards but student dashboard
    }

}


const { stdout } = require("process");
const rdl = require("readline");

const r1 = rdl.createInterface({
    input: process.stdin,
    output: process.stdout
})
