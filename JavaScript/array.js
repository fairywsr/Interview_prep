// Array mein se 18 ya us se zyada age walay users select karo aur unke names ka new array banao.
// const students = [1, 2, 3, 24, 51, 62, 27, 8];
// const adults = [];
// students.filter((e) => {
//   if (e > 18) {
//     adults.push(e);
//   }
// });
// console.log(adults);

// Array mein har fruit ki frequency count karo. Result ek object hona chahiye.
// const fruits = [
//   "apple",
//   "banana",
//   "kevi",
//   "apple",
//   "stoberry",
//   "grapes",
//   "apple",
//   "stoberry",
//   "grapes",
//   "apple",
//   "stoberry",
//   "grapes",
// ];
// const result = fruits.reduce((acc, fruit) => {
//   acc[fruit] = (acc[fruit] || 0) + 1;

//   return acc;
// }, {});
// console.log(result);

// 50 se zyada marks walay students ko select karo aur unke marks descending order mein sort karo.
// const students = [10, 200, 35, 240, 51, 602, 27, 80];
// const result = students.filter((e) => e > 50).sort((a, b) => b - a);
// console.log(result);

// Har product ke object mein ek nayi property finalPrice add karo. finalPrice, price ka 10% discount apply karne ke baad ho
// const products = [
//   { name: "Laptop", price: 1000 },
//   { name: "Phone", price: 500 },
//   { name: "Tablet", price: 300 },
// ];

// const result = products.map((product) => {
//   return {
//     // ...product,
//     finalPrice: product.price * 0.9,
//   };
// });
// console.log(products);
// console.log(result);

// Products ki total inventory value calculate karo. Har product ki quantity ko price se multiply karke total nikalo.

// const products = [
//   { name: "Laptop", price: 1000, quantity: 2 },
//   { name: "Mobile", price: 500, quantity: 3 },
//   { name: "Keyboard", price: 50, quantity: 5 },
//   { name: "Mouse", price: 25, quantity: 4 },
//   { name: "Monitor", price: 300, quantity: 2 },
// ];
// const result = products.reduce((acc, product) => {
//   return acc + product.price * product.quantity;
// }, 0);
// console.log(result);

// Array mein pehla student find karo jiske marks 80 se zyada hain.
// const students = [10, 40, 50, 50, 44, 88, 90, 709, 456, 30];
// const result = students.find((marks) => {
//   return marks > 80;
// });
// console.log(result);

// Check karo kya koi student 90 ya us se zyada marks rakhta hai, aur kya har student passing hai (marks >= 50). Dono results return karo.
// const students = [
//   { name: "Ali", marks: 65 },
//   { name: "Sara", marks: 90 },
//   { name: "Ahmed", marks: 45 },
//   { name: "Ayesha", marks: 80 },
//   { name: "Bilal", marks: 72 },
//   { name: "Zoya", marks: 38 },
// ];
// const result = students.some((student) => student.marks >= 50);
// const result1 = students.every((student) => student.marks > 50);
// console.log(result, result1);

// Transactions ko type ke mutabiq group karke total amount calculate karo.
// const transactions = [
//   { id: 1, type: "income", amount: 5000 },
//   { id: 2, type: "expense", amount: 1200 },
//   { id: 3, type: "income", amount: 3000 },
//   { id: 4, type: "expense", amount: 800 },
//   { id: 5, type: "income", amount: 2000 },
//   { id: 6, type: "expense", amount: 1500 },
//   { id: 7, type: "income", amount: 700 },
//   { id: 8, type: "expense", amount: 500 },
// ];
// const result = transactions.reduce(
//   (acc, curr) => {
//     acc[curr.type] += curr.amount;
//     return acc;
//   },
//   {
//     income: 0,
//     expense: 0,
//   },
// );

// console.log(result);

const products = [
  { name: "Laptop", price: 80000, category: "electronics" },
  { name: "Phone", price: 50000, category: "electronics" },
  { name: "Book", price: 1200, category: "education" },
  { name: "Chair", price: 7000, category: "furniture" },
  { name: "Keyboard", price: 3000, category: "electronics" },
];
const discountProduct = products.filter((product) => product.price > 10000);
// console.log(discountProduct);

const users = [
  { id: 1, name: "Ali", age: 17 },
  { id: 2, name: "Sara", age: 24 },
  { id: 3, name: "Ahmed", age: 21 },
  { id: 4, name: "Ayesha", age: 16 },
];
const userId = users.filter((user) => user.id == 3);
// console.log(userId);

const expenses = [1200, 800, 1500, 700, 2000, 500];
const totalExpense = expenses.reduce((acc, cur) => acc + cur, 0);
// console.log(totalExpense);

// const user = {
//   name: "Sara",
//   age: 22,
//   city: "Lahore",
//   profession: "Developer",
// };
// const user1 = {
//     user.city: "Karachi";
//     user.age: 25
// }

const students = [
  { name: "Ali", marks: [70, 80, 90] },
  { name: "Sara", marks: [85, 95, 90] },
  { name: "Ahmed", marks: [40, 50, 60] },
  { name: "Ayesha", marks: [90, 90, 100] },
];
const averageMarks = students.map((student) => {
  const sum = student.marks.reduce((total, curr) => total + curr, 0);
  const average = sum / student.marks.length;
  return {
    name: student.name,
    averageMarks: average.toFixed(2),
  };
});
// console.log(averageMarks);
