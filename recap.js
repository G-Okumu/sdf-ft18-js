// array is a list of items
// can be numbers, strings, another array, an object.

// 
// console.log(numbers[1]) // 90

let list_of_students = ["George", "Mike"];
// add another name here at the end
list_of_students.push("Jill");

// console.log(list_of_students);

let list_of_mixed_values = ["George", 89, 90.67, ["ten", 60]];




// slice => extract | add
// is used extracting part of the array

let numbers = [78, 90, 76];
// print the first 2 elements from the numbers array.
// Slice takes starting index and ending index, however the ending index isn't included. 
// cannot be used to add values to the array
// safe method

const the_First_Two_nos = numbers.slice(0, 2);

// console.log(the_First_Two_nos);
// console.log(numbers);


// splice
// extract from the array.
// destractive method, affects the original array
// const the_First_Two_using_Splice = numbers.splice(0, 2);
// console.log(the_First_Two_using_Splice);
// console.log(numbers);

// add values to the array.


// creating a copy

// let copy1 = numbers.slice(0, numbers.length);
// console.log("copy" + copy1);
// console.log("original" + numbers);

// let copy1 = numbers.splice(0, numbers.length);
// console.log("copy" + copy1);
// console.log("original" + numbers);


/// add another value at index 3 in numbers array
// starting index, 
// how many items should splice remove
// element being inserted.
// numbers.splice(1, 2, 40);

let new_nums = numbers.slice(0, 3); // method chaining
let final_value = new_nums.pop()// will remove the last element


console.log(numbers);
console.log(new_nums);
console.log(final_value);







let list_of_propertis = [
    {
        "name": "Kilimani apartments",
        "owner": "George"
    },
     {
        "name": "Gracious Apartment",
        "owner": "Wanjiku"
    },

]