// import {sum} from "./sum.js"
// test('adds 1 + 2 to equal 3', () => {
//     expect(sum(1, 2)).toBe(3)
// })
import { capitaliseFirstLetter } from "./sum.js"
import  {reverseString} from "./sum.js"
import { calculator } from "./sum.js"
import { analyzeArray } from "./sum.js"
import  {caesarCipher} from "./sum.js"

test('first letter to be capital letter', () => {
      expect(capitaliseFirstLetter("sarah")).toBe("Sarah")
})

test('expects a string to be reversed', () => {
    expect(reverseString("sarah")).toBe("haras")
})


test('performs basic arithmetic operations',  () => {
    expect(calculator.add(1, 6)).toBe(7)
    expect(calculator.substract(10, 5)).toBe(5)
    expect(calculator.divide(10, 5)).toBe(2)
    expect(calculator.multiply(2, 5)).toBe(10)
})


test('returns the correct array statistics', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});



test("wraps around z", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("keeps uppercase", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation", () => {
    expect(caesarCipher("Hello!", 3)).toBe("Khoor!");
});