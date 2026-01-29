
const bottle ={
    brand:'mum',
    price: 30,
    letter:1,
    color:'white'
}
// dot notation example;
console.log(bottle.color)
 
const student ={
    name:'Hasan',
    age:24,
    roll:1,
    year:2026,
    exam:{
        name:'final',
        date:'28',
    },
    subject:['bangla', 'english'],
    profession:'developer'
}
// bracket notation example;
console.log(student['exam']['date']);


console.log( (Object.keys(student)));

const name =student.name;
console.log(name) 

// chile object property er value gula o change kora jabe; are change ta bracket notion diye o kora jabe abar dot notation diye o kora jabe for example:


// dot notation;
student.age = 30;
const boyos = student.age;
console.log(boyos);

// bracket notation;
student['profession']='web developer';
console.log(student['profession']);


// object er property gula jehetu string , tai ei string ta ke kono ekta variable er value hisabe set kore bracket notation diye quotation chara use kora jabe for example:

const bocor = 'year';
console.log(student[bocor]);









