function pickPropArray(arr, prop) {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    let obj = arr[i];
    if (obj[prop] !== undefined) {
      res.push(obj[prop]); 
    }
  }

  return res;
}

const students = [
  { name: 'Павел', age: 20 },
  { name: 'Иван', age: 20 },
  { name: 'Эдем', age: 20 },
  { name: 'Денис', age: 20 },
  { name: 'Виктория', age: 20 },
  { age: 40 },
];

const result = pickPropArray(students, 'name');
console.log(result); 
