// 1.slice;
const country = 'Bangladesh, pakistan';
// console.log(country.indexOf('p'))
const part = country.slice(1,8);
// console.log(part);



// 2.split;
const name = 'i am a gentelman and good hardworking';
// console.log(name.split(' '));
// console.log(name.split('a'));

const friendStr = 'abul, babul, kabul, sharful, hossain';
const friend = friendStr.split(',');
console.log(friend);


// 3.join()
console.log(friend.join());
console.log(friend.join(''));
console.log(friend.join('+'));
console.log(friend.join('|  '));



// 4. concat
const student = 'Habib';
const student1 ='Rafiq';
// console.log(student.concat(' ').concat(student1));
console.log(student.concat(' ', student1));

const drinks =[20,10,50,60];
const fullName =student.concat(' ',student1, ' ',drinks);
console.log( fullName);

const waters = [100,200,300,500];
const arrayConcat =waters.concat(drinks);
console.log( arrayConcat)


