// -- HELLO WORLD
console.log("Hello, JavaScript!");


// -- VARIABLES
// let - local, var - global
let number = 10;
let float = 3.14;
let str = "John";
let bool = true;
let nothing = null;
let undef;               // undefined
let array = [1, 2, 3];


// -- imput output
let test = +prompt()
alert(test)

// -- OPERATORS
let x = 10;
let sum = 5 + 3;
let subtract = 10 - 2;
let multiply = 4 * 2;
let divide = 16 / 2;
let power = 2 ** 3;

console.log("sum:", sum, "subtract:", subtract, "multiply:", multiply, "divide:", divide, "power:", power);


// -- CONDITIONS
if (x > 5) {
    console.log("Big");
} else if (x === 5) {
    console.log("Equal");
} else {
    console.log("Small");
}


// -- LOOPS
let i = 1;
while (i <= 5) {
    console.log("loop1:", i);
    i++;
}

// for
for (let i = 1; i <= 5; i++) {
    console.log("loop2:", i);
}


// -- FUNCTION
function add(a, b) {
    return a + b;
}
console.log("Function:", add(3, 4));


// -- ARROW FUNCTION (modern JS)
const add2 = (a, b) => a + b;
console.log("Arrow Function:", add2(5, 6));


// -- ARRAY
let nums = [1, 2, 3];
console.log("Array[0]:", nums[0]);   // JS starts at index 0


// -- OBJECT (DICTIONARY)
let person = {
    name: "Alice",
    age: 25
};
console.log("Object.name:", person.name);


// -- ITERATING
for (let i = 0; i < nums.length; i++) {
    console.log("Iterate array:", i, nums[i]);
}
for (let v of nums) {
    console.log("for...of:", v);
}
for (let k in person) {
    console.log("Iterate object:", k, person[k]);
}


// -- STRING METHODS
let text = "hello";
console.log(text.toUpperCase());   // HELLO
console.log(text.length);          // 5


// -- TYPE CHECK
console.log(typeof number);   // number
console.log(typeof str);      // string


// -- JSON
let json = JSON.stringify(person);   // object → string
let obj = JSON.parse(json);                 // string → object


// -- TRY / CATCH
try {
    throw new Error("Something went wrong");
} catch (e) {
    console.log("Error:", e.message);
}


// -- CLASS
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(this.name + " makes a noise");
    }
}

let dog = new Animal("Rex");
dog.speak();


// -- ASYNC / AWAIT
async function asyncExample() {
    return "Done";
}

asyncExample().then(res => console.log(res));


// -- PROMISE
let promise = new Promise((resolve, reject) => {
    resolve("Success");
});

promise.then(res => console.log(res));