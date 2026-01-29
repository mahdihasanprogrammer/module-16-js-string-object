

const sentence = 'i am want to learning web dev';

// string revers method-1 using for- of loop;
let reversed = '';
for(const letter of sentence){
    reversed = letter +reversed;
  
}
  console.log(reversed)


// string revers method-2 using for loop;
let rev = '';
for(let i =0; i < sentence.length; i++){
    const letter = sentence[i];
    rev = letter + rev;
    
}
console.log(rev)


// shortcut; method -3
const reverse = sentence.split('').reverse().join('');
console.log(reverse)