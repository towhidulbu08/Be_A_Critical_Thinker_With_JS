const numbers = [40, 100, 1, 5, 25, 10];
const fruits = ["Banana", "apple", "Cherry", "date"];

// const sortedNumber = numbers.sort((a, b) => a - b); // in place sorting
fruits.sort((a, b) => a.localeCompare(b));

// console.log(fruits);

// Nested array flat

// const arr = [1, 2, 3, [4, 5, [8, 9]]];
// const flatArr = arr.flat(Infinity);
// console.log(flatArr);

const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];

const filterTags = [...new Set(tagsFromPosts.flat())];

console.log(filterTags);
