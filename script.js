//Print each item of the array ["Mango", "Banana", "Orange"] using for…of.
let fruits = ["Mango", "Banana", "Orange"];
for (let fruit of fruits) {
    alert(fruit);
}

//Show the keys and values of the object {name: "Ali", age: 25, country: "BD"} using for…in.
let person = {name: "Ali", age: 25, country: "BD"};
for (let key in person) {
    //alert(`${key}: ${person[key]}`)
    alert(key + ": " + person[key]);
    };

//Loop through an array of objects and print the details of each one.
let people = [
    {name: "Ali", age: 25, country: "BD"},
    {name: "Sara", age: 30, country: "PK"},
    {name: "John", age: 28, country: "US"}
]
for (let person of people) {
    //alert(`Name: ${person.name}, Age: ${person.age}, Country: ${person.country}`);
    alert("Name: " + person.name + ", Age: " + person.age + ", Country: " + person.country);
}
