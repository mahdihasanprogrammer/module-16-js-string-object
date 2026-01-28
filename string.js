/**
 * string 4 prokar:
 * 1.single quote;
 * 2.double quote;
 * 3. template string;
 *  4. new String('') for example: const thana = new String('Senbag');;
 */

const country = 'Bangladesh';
const division = "Chattogram";
const distric= `Noakhali`;
const thana = new String('senbag');
console.log(typeof thana);

// console.log(country.length)
// console.log(country[6]);
country[0]='D';
console.log(country)

const array = ['bangladesh', 'pk', 'afg'];
array[1]= 'pakistan';
console.log(array)