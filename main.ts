/**
 * @author Ethan White
 * @version 1.0.0
 * @date 2025-11-21
 * @fileoverview This program will tell you if you can enter a pie eating contest or not
 */

//create variables
const minimum: number = 77
const maximum: number = 105

//input
let weightinput = prompt("how much do you weigh in kgs?")
let weight = Number(weightinput)

//deciding whether or not they can participate
if (weight >= minimum && weight <= maximum) {
  console.log("You may enter the contest")
}

if (weight > maximum) {
  console.log("You are too heavy")
}

if (weight < minimum) {
  console.log("You are too light")
}

console.log("\nDone.")
