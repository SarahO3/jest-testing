 export function sum(a, b){
    return a + b
}


// a capitalise function that returns a string with the first letter capitalise
export function capitaliseFirstLetter(string){
    return string.charAt(0).toUpperCase() + string.slice(1)
}

// reverse string function that takes a string and reverse it
 export function reverseString(string){
    return string.split("").reverse().join("")
}

// a calculator object that contains functions for add, subtract, divide and multiply
export const calculator = {
     add(a, b){
        return a + b
    },

    substract(a, b){
        return a - b
    },

    divide(a, b){
        return a / b
    },

    multiply(a, b){
        return a * b
    }
} 

// an analyze array function that takes array of numbers and 
// returns an object with the following porperties average, min, max, length

export function analyzeArray(arr){

const min = Math.min(...arr);
    const max = Math.max(...arr);
    const length = arr.length;
    const average = arr.reduce((cum, cur) => cum + cur, 0) / length;

return {
    min,
    max, 
    length,
    average

}
}


export function caesarCipher(string, shift) {
  const lower = "abcdefghijklmnopqrstuvwxyz";
               //01234567890123456789012345
// lower is our alphabet map. We find where a letter is,
//  move forward by the shift amount, 
// then look up the new letter at the new position. 
//  if new position is outside is not in alphaphet, we call modulo
// to get remainder which will now be alphabet position
// set result dynamically with bracket

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

 let result = ""

  for (const char of string) {



    if (lower.includes(char)) {
      const index = lower.indexOf(char);
      const newIndex = (index + shift) % 26;
      result += lower[newIndex];

    } else if (upper.includes(char)) {
      const index = upper.indexOf(char);
      const newIndex = (index + shift) % 26;
      result += upper[newIndex];

    } else {
      result += char;

    }

  }

  return result;
}


