// Task-1
// Access the golden rod color value in output.

const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

// console.log(colors['golden rod']);


// Task-2
// For this object below add a property named passenger capacity with value 5

const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};

car.passengerCapacity=5;
// console.log(car.passengerCapacity);



// Task-3
// Display the physics marks as output.

const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

// console.log(student.physics.marks);



// Task-4
// Count the number of properties.


let Student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

// method-1
const keys = Object.keys(Student);
// console.log(keys.length);

// method-2
let count =0;
// for(const key of keys){
//     count++;
// }
// // console.log(count);


// method-3
for(const prop in Student){
    count++;
}
// console.log(count);



// Task-5 (Hard)
// Loop through an object and print the key-value pairs with their types

let myObject = {
name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

for(const prop in myObject){
    console.log('key : ', prop, ' | ', 'type : ', (typeof myObject[prop]))
}

const properties = Object.keys(myObject);
for(const property of properties){
    
    const typeOf =(typeof myObject[property]);
    console.log(`key : ${property} | type: ${typeOf}`)
}