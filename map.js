const course1 = {
  name: "Programming hero",
};
const course2 = {
  name: "Level-2",
};
const courses = [
  [course1, "Level 1"],
  [course2, "Level 2"],
];
const map = new Map(courses);

// map.set(course1, { courseId: "Level-1" });
// map.set(course2, { courseId: "Level-2" });

// map.delete(course1);

// console.log(map.has(course2));

// map.forEach((value, key) => console.log("Key", key, "Value", value));

// console.log([...map.keys()]);
// console.log([...map.values()]);

// for (let key of map.keys()) {
//   console.log(key);
// }

console.log(map);
