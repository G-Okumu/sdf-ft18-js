/**
 * Create a function named isPalindrome that takes a single parameter, 
 * word, which is a string.
 * The function should return true if the string is a palindrome
 *  (reads the same forward and backward), and false otherwise.
 * 
 */

function isPalindrome(str) {
    let formattedStr = str.toLowerCase();

    let newStr = ""; // a variable that is storing an empty value.

    for (let i = formattedStr.length - 1; i >= 0; i--) {
        newStr = newStr + formattedStr[i]; // we are concantinating each str character into the newStr
    }


    if (newStr === formattedStr) {
        return true;
    } else {
        return false;
    }
}


console.log(isPalindrome("Dad"));

// print 1 - 10 using for loop
// print each character in this variable.

// let my_name = "George";

// console.log(my_name.length - 1); // index of the last element.

// print my_name in reverse order

// for(let i="e"; i <= my_name.length; i--;){

// } Brian's solution


// print 10 - 1
// for(let i = 10; i >= 1; i--){
//     console.log(i);
// }