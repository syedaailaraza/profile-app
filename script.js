// FUNCTION 1: Add numbers
function add(a, b) {
    return a + b;
}

console.log(add(2, 3));


// FUNCTION 2: Reverse string
function reverse(str) {
    return str.split("").reverse().join("");
}

console.log(reverse("hello"));


// ARRAY PRACTICE

let numbers = [1, 2, 3, 4, 5];

// map → double numbers
let doubled = numbers.map(n => n * 2);
console.log(doubled);

// filter → numbers > 2
let filtered = numbers.filter(n => n > 2);
console.log(filtered);


// DESTRUCTURING
let user = { name: "Ali", age: 20 };
let { name, age } = user;

console.log(name);


// SPREAD OPERATOR
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];

console.log(arr2);

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent!");
});