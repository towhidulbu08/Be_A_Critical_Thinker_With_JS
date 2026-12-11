//Some
// const numbers = [1, 3, 5, 7];
// let hasEvenNumber = numbers.some((num) => num % 2 === 0);

// console.log(hasEvenNumber); // true

// Every
// let hasAllEvenNumbers = numbers.every((num) => num % 2 === 0);

// console.log(hasAllEvenNumbers); // false

// const currentUser = ["user", "editor", "admin"];

// const featureAccessRoles = ["admin", "manager"];

// const canAccess = currentUser.some((role) => featureAccessRoles.includes(role));

//Array.from()

// const arr = Array.from({ length: 5 }, (_, i) => i);
// const arr = Array.from([1, 2, 3], (value, i) => value + 1);

// console.log(arr);

const range = (start, stop, step) =>
  Array.from(
    { length: Math.ceil((stop - start) / step) },
    (_, i) => start + i * step,
  );

console.log(range(1, 10, 2));
