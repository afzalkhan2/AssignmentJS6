// CH 26-30 Q1

/*
var num = parseFloat(prompt("Enter a positive number:"))

document.write("Number: " + num + "<br>")

document.write("Round off value: " + Math.round(num) + "<br>")

document.write("Floor value: " + Math.floor(num) + "<br>")

document.write("Ceil value: " + Math.ceil(num))
*/


// CH 26-30 Q2

/*
var num = parseFloat(prompt("Enter a negative floating-point number:"))

document.write("Number: " + num + "<br>")

document.write("Round off value: " + Math.round(num) + "<br>")

document.write("Floor value: " + Math.floor(num) + "<br>")

document.write("Ceil value: " + Math.ceil(num))
*/


// CH 26-30 Q3

/*
var num = parseFloat(prompt("Enter a number:"))

document.write("The absolute value of " + num + " is " + Math.abs(num))
*/


// CH 26-30 Q4

/*

var dice = Math.floor(Math.random() * 6) + 1

document.write("Random dice value: " + dice)

*/

// CH 26-30 Q5

/*
var coin

if (Math.random() < 0.5){ 
        coin = "Heads"  
    } 
else {
       coin = "Tails"
        }

document.write("Coin value: " + coin)
*/


// CH 26-30 Q6

/*

var num = Math.floor(Math.random() * 100) + 1

document.write("Random number between 1 and 100: " + num)

*/


// CH 26-30 Q7

/*

var userInput = prompt("Enter your weight:")

var weight = parseFloat(userInput)

document.write("Your weight is: " + weight + " kilograms")

*/

// CH 26-30 Q8


var secretNumber = Math.floor(Math.random() * 10) + 1

var userGuess = parseInt(prompt("Guess a number between 1 and 10:"))

if (userGuess === secretNumber) {
    document.write("Congratulations! You guessed the correct number: " + secretNumber)
} else {
    document.write("Sorry, try again. The secret number was: " + secretNumber)
}

