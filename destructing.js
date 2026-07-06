// primitive - non-primitive.

const { log } = require("node:console");

// non-primite, [object & array]

// destructuring => unpacking values/items from an array or object.

let names = ["Enos", "George", "Mike", "Catherine", "Lynne"];

// log(names[0]) // Enos
// log(names[1]) // George

// destructuring an array.
[,,,name3,name5 ] = names; // reassigned the array into name1

[name1, name2, ...rest ] = names; // reassigned the array into name1


// log(name3, name5);
// log(rest);


/**
 * Destructing an object
 * 
 */


const fruit = {
    name: "Guava",
    price: 34.8,
    nutritional_value: 23,
    "place grown": "Kenya"
}

fruit.name // Guava
fruit.price // 34.8
fruit["place grown"] // Kenya

const {name, price, "place grown": placeGrown } = fruit;
log(name);
log(price, placeGrown);


// functions that returns coordinates

function getCoordinates(){
    return [100, 78];
}

const [x, y] = getCoordinates()

log(y);


const student = {
    name: "George",
    marital_condition: {
        status: "coming",
        spouse_name: "might be you", 
        children: 3
    }
}

const { marital_condition: {spouse_name, children},name_of_student, age = 45} = student;

log(spouse_name, children);



