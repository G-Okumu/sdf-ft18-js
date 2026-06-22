// program that generates receipt for a purchase.
// vat base 16%






function generateReceipt(customer_name, amount, discount = 0) {

    /**
     * 
     * @param {*} amount 
     * @returns tax amount
     */
    // NESTED FN
    function calculateTax(amount) {
        return amount * 0.16;
    }

    /**
     * 
     * @param {*} amount 
     * @param {*} percentage_discount_given 
     * @returns discount amount
     */
    // NESTED FN
    function calculateDiscount(amount, percentage_discount_given) {
        return amount * (percentage_discount_given / 100)
    }

    const tax = calculateTax(amount);

    const discount_given = calculateDiscount(amount, discount);

    const finalAmount = (amount + tax) - discount;

    console.log("                                  ");

    console.log("====Customer Receipt=====");
    console.log("Customer Name: " + customer_name)
    console.log("Amount: " + amount);
    console.log("VAT Tax: " + tax);
    console.log("Discount Given: " + discount_given);

    console.log(`Invoice Amount: ${finalAmount}`)
}

generateReceipt("Michael", 6000, 0);

generateReceipt("Enos", 50000, 20);

