const honda = {color:'blue', cc:125, color: 'red'};

// empty object create kore er vitore property set korar system;

// method-1;
const laptop = {};
laptop.name='dell';
laptop.price = 40000;
console.log(laptop);


// method-2;
const mobile = new Object();
mobile.name='apple';
mobile.price =20000;
console.log(mobile);

// method-3;
const pencil = Object.create({});
pencil.name= 'r f l';
console.log(pencil)