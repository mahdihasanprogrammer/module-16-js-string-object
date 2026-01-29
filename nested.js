const college = {
    name:'Jamia Rashidia',
    unique:{
        mehmandari:'sera',
        result:{
            gpa:5,
        }
    },
    class:'IFTA',
    events:['10 e moharrom', '16 e december', '26 e march'],
}

const event = college.events[2]= '21 e february';
console.log(event);

delete college.class;

const arr = [20,10,30,40];
let rev = [];
for(let i =0; i< arr.length; i++){
    rev.unshift(arr[i]);
    
}
console.log(rev)