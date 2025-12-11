import { sortBy } from "jsr:@std/collections";
const generateRandom = (number) => {
  return (Math.random() * number);
};
const obj = {};

for (let i = 0; i < 100000000; i++) {
  const random = generateRandom(10);
  obj[Math.floor(random)] = (obj[random] || 0) + 1;
}

const setOfRandoms = Object.entries(obj).map((el) => ({
  value: el[0],
  freq: el[1],
}));

console.log(sortBy(setOfRandoms, (x) => x.freq));
