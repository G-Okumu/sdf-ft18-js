// Create a program that calculates the actula price of an item before tax levy.
// take base vat as 16% in every product





// functions => a block of code that contains instructions to be executed
// Reduce the the number of repetitions for an algorithm.

// within the (), you can introduce variables that ca store values whenever you call your fucntion
// these variables = fn parameters
// values provided to parameters whenever you call a fn, are called arguments.

function calculate_actual_price_of_a_product_before_tax(product, price, vat) {

    let tax_imposed = (vat/100) * price;
    let actual_price = price - tax_imposed;
    
    console.log(actual_price)
    // return actual_price; final output that the function gives.

}

// calculate_actual_price_of_a_product_before_tax("Bread", 65, 16) // calling the function
// calculate_actual_price_of_a_product_before_tax("Milk", 95, 16);

// function add(num1, num2){
//     let result = num1 + num2;
//     return result;
// }


// let final_result = add(56, 78);

// console.log(final_result);




let first_name = "Michael";
let second_name = "Godwill";

// concantination
// let full_name = first_name + " " + second_name;

// interpolation 
let full_name = `${first_name} ${second_name}`;


console.log(full_name);


