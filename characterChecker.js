const input = require("readline-sync");

//prompt the user to enter a string

let userString = input.question("Please enter a string: ");

//prompt the user to enter a number

let userNumber = input.question(
  "Please enter a number to know the character at that position. Remember that the first character is at position 0: ",
);

let character = userString[userNumber];

console.log("The character at position " + userNumber + " is: " + character);
