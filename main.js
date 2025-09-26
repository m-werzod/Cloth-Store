const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = arr1.concat(arr2);

const sum = combined.reduce((total, num) => total + num, 0);

console.log(sum); 



