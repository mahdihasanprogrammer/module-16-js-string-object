// Task-1:
// Count how many times a string has the letter a;

const str1 = 'i am a good hardworking And smart boy';
let count=0;
for(const task of str1){
   if(task === 'a'){
    count++;
   }
}
// console.log(count);

// task-2;
// Count how many times a string has the letter a or A;
let count2 =0;
for(const task2 of str1){
    if(task2.toLowerCase()=== 'a'){
        // count2++
    }
}
// console.log(count2);


// Task-3:
// Check whether a string contains all the vowels a, e, i, o, u;


// method-1;
const task3 ='Education is important';
const str = task3.toLowerCase();
// let a = false;
// let e =false;
// let i = false;
// let o =false;
// let u = false;

// for(const word of str){
// if (word === "a") a = true;
//   if (word === "e") e = true;
//   if (word === "i") i = true;
//   if (word === "o") o = true;
//   if (word === "u") u = true;
  
// }

// if(a && e&& i&& o&& u){
//     console.log('vowel ace')
// }
// else{
//     console.log('vowel nai')
// }


//  method-2;
const vowels =['a','e','i','o','u'];
let result = true;
for(const vowel of vowels){
    if(!str.includes(vowel)){
        result = false;
        break
    }
}
console.log(result);


// task-4;
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

const strReplace1 = 'your exam is coming try for next exam';
// console.log(strReplace1.replaceAll('x', 'y'));

const strReplace2 = 'where your eXam spot';
// console.log(strReplace2.replace('X', 'Y'));


// task-5;
// Capitalize Every first Letter of each word in a String;

const str5 = 'Capitalize Every first Letter of each word in a String';
const split =str5.split(' ');
for(const word of split){
    // console.log(word[0].toUpperCase()+ word.slice(1))
}






