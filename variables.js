
 // refer during before initialization.

 // diffrence btn var, let and const => var supports hoisting, however let and const do not.


let u_name = "George"; // string var

const u_name2 = "George";

console.log(u_name);
// js compiled and interpreted
// compilation => engine parses your code and tokenizing it, then saving each piece in menory.
// interpretation happens during execution.


// var keyword: a variable with a var keyword they are preserved in memory durng compilation
// but assignment happens during execution.

// for let and const, they are preserved in Temporal Dead Zone
// a memory is created, but, you allowed to access them.