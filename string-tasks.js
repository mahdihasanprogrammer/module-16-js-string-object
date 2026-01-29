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

const task3 ='Education is important';



// task-4;
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

const strReplace1 = 'your exam is coming try for next exam';
console.log(strReplace1.replaceAll('x', 'y'));

const strReplace2 = 'where your eXam spot';
console.log(strReplace2.replace('X', 'Y'));


// task-5;
// Capitalize Every first Letter of each word in a String;

const str5 = 'Capitalize Every first Letter of each word in a String';






