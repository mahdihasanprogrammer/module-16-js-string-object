
// .toLowerCase . toUpperCase example;
const subject = 'Bangla';
const book = 'bangla';

// string ke compaire korar somoy kaj e  lage ; hoyto sobgula re .toLowerCase() kore dimu , are na hoy .toUpperCase() kore dimu tahole are sommossa hobe  na;

// .toLowerCase(): example;
if(subject.toLowerCase()=== book.toLowerCase()){
    console.log('thik ace no problem')
}
else{
    console.log('dur! mia ki kaj koren')
}

// .toUpperCase(): example;
if(subject.toUpperCase()=== book.toUpperCase()){
    console.log('this all upperCase')
}
else{
    console.log('tor matha ki likhcoc')
}

// .trim()--> etar kaj holo samne picher space ke remove kora;

const drink = ' water';
const water = 'water    ';
if(drink.trim() === water.trim()){
    console.log('this is same')
}
else{
    console.log('this is not same')
}
