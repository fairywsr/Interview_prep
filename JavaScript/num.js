// function evenODd(num) {
//   Number(num);
//   if (num % 2 === 0) {
//     console.log(`${num} is even`);
//   } else if (num % 2 !== 0) {
//     console.log(`${num} is odd, ${typeof num}`);
//   } else {
//     console.log(`${num} is not even or odd`);
//   }
//   return typeof num;
// }
// console.log(evenODd(22));
// console.log(evenODd("25"));

// sum
function sum(num) {
  console.log(typeof num);
  let totalSum = 0;
  for (let i = 0; i <= num.length - 1; i++) {
    totalSum += num[i];
  }
  return totalSum;
}
console.log(sum([23, 45, 78, 77]));

// const numbers = [12, 5, 8, 130, 44, 3, 90].filter((num) => num > 10);
// console.log(numbers);

const numbers = [23, 78, 12, 99, 45, 67];
let num = 0;
for (let i = 0; i <= numbers.length - 1; i++) {
  console.log(numbers[i]);
  if (numbers[i] > num) {
    num == numbers[i];
  }
}
console.log(num);
