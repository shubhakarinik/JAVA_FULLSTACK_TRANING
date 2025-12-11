// 1. LET & CONST
//Block-scoped variable. Can be updated.
//Block-scoped but cannot be reassigned
let x = 10;
const y = 20;
console.log("Let/const:", x, y);



// 2. ARROW FUNCTION
// Shorter function syntax.
const add = (a, b) => a + b;
console.log("Arrow Add:", add(5,3));

// 3. TEMPLATE LITERALS
const name = "Kamali";
console.log('Hello ${name}, welcome to ES6!');

// 4. DESTRUCTING
// Array
//Extract values from arrays/objects.
const nums = [100, 200];
const [n1, n2] = nums;
console.log("Array Destructure:", n1, n2);

// Object
const user = { id: 1, uname: "Shubhaa"};
const {id, uname } = user;
console.log("Object Destructure:", id, uname);

// 5. PROMISE
// Represents future value.
const promise = new Promise(resolve => {
    setTimeout(() => resolve("Promise Resolved!"), 1000);
});

promise.then(msg => console.log("Promise:", msg));


// 6. ASYNC / AWAIT
// Cleaner syntax for Promises.
const fetchData = async () => {
    const data = await promise;
    console.log("Async/Await:", data);
};
fetchData();


console.log("Event Loop Start");

setTimeout(() => console.log("Timeout Executed"), 0);

console.log("Event Loop End");

function outer() {
    let count = 0;
    return function inner() {
        count++;
        return count;
    };
}
const counter = outer();
console.log("Closure:", counter());
console.log("Closure:", counter());

// 9. HOISTING
// JavaScript moves declarations to top before execution.
console.log("Hoisting Example:");
console.log(a); // undefined
var a = 50;







