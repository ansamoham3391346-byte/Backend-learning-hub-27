/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and khalid the delivery guy
 * has lost his way because his GPS stopped working.
 * Help khalid deliver the pizza before it turns into a frisbee!
 */

/*
 * 
 * 
 */


// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let name ="Ahmed";
const pizzaFlavor = "pepperoni";


// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10 ;
let isPizzaHot = true;
let deliveryAddress = "123 Street ";

console.log(typeof hungerLevel); 
console.log(typeof isPizzaHot);  
console.log(typeof deliveryAddress);

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let orderTotal ="85";
let tip = 15;
let coerce =true;
console.log(Number(orderTotal) + tip + Number(coerce));


// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = Number(orderTotal) + tip;
let minutesWaiting = 45 + 15;
let isEven = minutesWaiting % 2 === 0;
// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
console.log(2 + 3 * 4 - 1); // 13
console.log((2 + 3) * (4 - 1));  // 15


// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot&& hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT");
}else if(hungerLevel<=7 && hungerLevel>=5){
    console.log("Walk, you have dignity");
}else{
    console.log("Order sushi next time");
}
// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
/*
 hungerLevel > 5 is an expression that evaluates to true or false

 if (hungerLevel > 5) { ... } is a statement that performs an action based on the result of the expression

*/

// ==========================================
// 8️⃣ Strings
// ==========================================

 console.log("upper case: ",pizzaFlavor.toUpperCase());
 console.log("length: ",pizzaFlavor.length);
 console.log("include : " ,pizzaFlavor.includes("pepper"));


// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`student name : ${name}, pizza flavor ${pizzaFlavor} minutes waiting: ${minutesWaiting}`);


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let topping = ["cheese", "pepperoni", "mushrooms"];
let order = {
    customer  :name,
    flavor : pizzaFlavor,
    isDelivered : false
};
order.isDelivered =true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// Function Declaration
function calculateTotalBill(price, tip) {
    return price + tip;
}

let calculateTotalBillArrow = (price, tip) => price + tip;

let sum1 = calculateTotalBill(Number(orderTotal), tip); 
let sum2 = calculateTotalBillArrow(Number(orderTotal), tip);
console.log(`sum of function: ${sum1} = sum of arrow function: ${sum2}`);

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops = ["Ahmed", "Sara", "Mona", "Tarek"];
for(let i = 0; i < stops.length; i++){
    console.log (`Delivering to ${stops[i]}....`);
    if (stops[i] == "Ahmed")
        break;
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP khalid DELIVER AHMED'S PIZZA! 🍕
