// 1️⃣ Reverse a String (Manual Method Only)
// function reverseWord(str) {
//   let reverseWord = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reverseWord += str[i];
//   }
//   return reverseWord;
// }
// console.log(reverseWord("abcc"));

// 2️⃣ Check if a String is a Palindrome
// method-1 check palindrome
// const palindrome = "noon";
// let isPalindrome = "";
// for (let i = palindrome.length - 1; i >= 0; i--) {
//   isPalindrome += palindrome[i];
//   console.log(isPalindrome);
// }
// if (isPalindrome === palindrome) {
//   console.log(`${palindrome} is palandrom string`);
// } else {
//   console.log(`${palindrome} is not palandrom string`);
// }

// method-2 o(n)
// function checkPalindrome(str) {
//   let leftIndex = 0;
//   let rightIndex = str.length - 1;
//   while (leftIndex < rightIndex) {
//     if (str[leftIndex] !== str[rightIndex]) {
//       console.log(`${str} is not palindrome`);
//       return false;
//     }
//     leftIndex++;
//     rightIndex--;
//   }
//   console.log(`${str} is palindrome`);
//   return true;
// }

// leftindex           rightIndex
// word is madam
// 0                      4
// 1                      3
// 2                      2
// 3                      1
// 4                      0
// checkPalindrome("hello");
// checkPalindrome("abba");
// checkPalindrome("abbc");
// checkPalindrome("yelley");

// 3️⃣ Count Frequency of Each Character
// function countFrequency(str) {
//   const frequency = {};
//   for (let i = 0; i < str.length; i++) {
//     frequency[str[i]] = (frequency[str[i]] || 0) + 1;
//     console.log(`${frequency[str[i]]} = ${(frequency[str[i]] || 0) + 1}`);
//   }
//   return frequency;
// }
// console.log(countFrequency("Banana"));

// reverse string ----javascript
const words = "javascript";
let reverseWord = "";
for (let i = words.length - 1; i >= 0; i--) {
  reverseWord += words[i];
}
// console.log(reverseWord);

// count frequency
const word = "javascriptdeveloper";
const frequency = {};
for (let i = 0; i < word.length - 1; i++) {
  frequency[word[i]] = (frequency[word[i]] || 0) + 1;
}
// console.log(frequency);

const numbers = [2, 4, 6, 8, 10, 12];
const numLogic = numbers.filter((num) => num > 7 && num % 3 == 0);
// console.log(numLogic);

const transactions = [
  { type: "income", amount: 1000 },
  { type: "expense", amount: 300 },
  { type: "income", amount: 2000 },
  { type: "expense", amount: 500 },
  { type: "income", amount: 1500 },
];

const totalIncome = transactions.reduce(
  (total, curr) => {
    total[curr.type] += curr.amount;
    return total;
  },
  {
    income: 0,
    expense: 0,
  },
);
// console.log(totalIncome);

// remove duplicates
const numbersDup = [1, 2, 3, 2, 4, 5, 1, 6, 3];
let newArr = [];
for (let i = 0; i <= numbersDup.length - 1; i++) {
  if (!newArr.includes(numbersDup[i])) {
    newArr.push(numbersDup[i]);
  }
}
// console.log(newArr);

// check palindrome
function checkPalindrome(str) {
  let leftIndex = 0;
  let rightIndex = str.length - 1;
  while (leftIndex < rightIndex) {
    if (str[leftIndex] !== str[rightIndex]) {
      return console.log(`${str} is not palindrome`);
    }
    leftIndex++;
    rightIndex--;
  }
  return console.log(`${str} is palindrome`);
}
checkPalindrome("madam");

const employees = [
  { name: "Ali", department: "IT" },
  { name: "Sara", department: "HR" },
  { name: "Ahmed", department: "IT" },
  { name: "Ayesha", department: "Finance" },
  { name: "Bilal", department: "HR" },
  { name: "Zoya", department: "IT" },
];

const countEmploys = employees.reduce(
  (total, curr) => {
    total[curr.department] += (total[curr.employees] || 0) + 1;
    return total;
  },
  { IT: 0, HR: 0, Finance: 0 },
);

// console.log(countEmploys);

// Un students ke names return karo jinka average marks 80 ya us se zyada hai.
const students = [
  { name: "Ali", marks: [80, 90, 75] },
  { name: "Sara", marks: [95, 92, 90] },
  { name: "Ahmed", marks: [40, 50, 45] },
  { name: "Ayesha", marks: [85, 88, 90] },
];
