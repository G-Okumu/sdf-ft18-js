// spread operator

const { log } = require("console");

let numbers = [1, 2, 3, 4];

// slice, map to create of an array, but they do not affect the original array

let copy_of_array = numbers.slice(0, numbers.length);

log(copy_of_array);

// splice =

// spread operate to create copies of array.

let copy_of_array2 = [...numbers];
log(copy_of_array2);


// unpack values using spread operator.
// toa ndani ya box, weka nje.
log(...numbers);

// add more items to an array
let new_numbers = [...numbers, 89, 78, 0];

log("New numbers added: " + new_numbers);



// adding new items to an array
numbers.splice(1, 0, 34);
log(numbers);


// spread operator with objects.

let student = {
    name: "Lynneflorence",
    age: 20
}

// add a new property to lynneflorence
let updateStudent = {
    ...student,
    grade: "Grade 20"
}

log(updateStudent);

// Rest.
