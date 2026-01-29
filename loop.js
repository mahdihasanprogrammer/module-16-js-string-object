const mobile ={
    brand:'samsung',
    model:'A56',
    price:48000,
    color:'white',
    camera:'50mp',
    ram:'8gb',
    rom:'128gb'
}


for(const prop in mobile){
    console.log(prop, ':',mobile[prop])
}

const keys = Object.keys(mobile);
// console.log(keys);

// for loop , 
 for(let i=0; i< keys.length; i++){
    // console.log(keys[i], mobile[keys[i]])
 }

//  for of loop;
 for(const key of keys){
    console.log(key,mobile[key])
 }
