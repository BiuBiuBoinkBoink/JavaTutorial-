// Create two variables, firstCard and secondCard.
// Set their values to a random number between 2-11

// Create a variable, Sum and set it to the sum of the two cards 



// let firstCard = 6
// let secondCard = 9  

// let sum = firstCard + secondCard 

// if (sum < 21) {
//     console.log("Do you want to draw a new card?")
// } else if (sum === 21) { 
//     console.log("Woohoo! You got blackjack")

// } else {
//     console.log("You've out of the game!")
// }


// let firstCard = 10 
// let secondCard = 7 
// let sum = firstCard + secondCard 
// let hasBlackJack = false 

// // Write the conditional according to these rules: 
  

// // if less than or equal to 20 -> " Do you want to draw a new card?"
// // else if exactly 21 0> "Woohoo! You've got Blackjack!"
// // else -> "You're out of the game!"




// // 1. Create a variable called isAlive and assign it to True

// let isAlive = true


// // 2. Flip its value to false in the appropriate code block 


// if (sum <= 20) {
//     console.log("Do you want to draw a new card?")
// } else if (sum === 21){
//     console.log("Woohoo! You've got a Blackjack")
//     hasBlackJack = true
// } else {
//     console.log("You're out of the game!")
//     isAlive = false
// }


// // CASH OUT 

// console.log(hasBlackJack)




// console.log(4 ===3 )
// console.log(5 > 2)
// console.log(12 > 12)
// console.log(3 < 0)
// console.log(3 >= 3)
// console.log(11 <= 11)
// console.log(3 <= 2)




// let firstCard = 10
// let secondCard = 11 
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true


// // 1. Declare a variable called message and assign its value to an empty string

// let message = " "

// // 2. Reassign the message variable to the string we're logging out 



// if (sum <= 20) {
//     message ="Do you want to draw a new card?"
// } else if (sum === 21){
//     message ="Woohoo! You've got a Blackjack"
//     hasBlackJack = true
// } else {
//     message ="You're out of the game!"
//     isAlive = false
// }

// //  3. log it out 

// console.log(message)




// let firstCard = 10
// let secondCard = 11 
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""


// // 2. Create a startGame() function, Move the conditional 
// // below inside the body of the function 
// function startGame() {



//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }

// }

// console.log(message)



// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""


// // 1. Store the message-el paragraph in a variable called messageEl
// let messageEl = document.getElementById("message-el")
// console.log(messageEl)

// if (sum <= 20) {
//     message ="Do you want to draw a new card?"
// } else if (sum === 21){
//     message ="Woohoo! You've got a Blackjack"
//     hasBlackJack = true
// } else {
//     message ="You're out of the game!"
//     isAlive = false


// // 2. Display the message in the messageEL using messageEl.textContent
//     messageEl.textContent = message
// }


// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// // 2. Store the sum paragraph in a variable called sumEl
// // let sumEl = document.getElementById("sum-El")
// let sumEl = document.querySelector("#sum-el")


// console.log(sumEl)

// function startGame() {

//     // 3. Render the sum on the page using this format -> "Sum:14"
//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// // 2. Store the cards paragraph in a variable called cardsEl

// let cardsEl = document.getElementById("cards-el")





// function startGame() {

//     // 3. Render the cards on the page using this format -> "Cards:14"
//     cardsEl.textContent = "Cards: " + firstCard + " " + secondCard

//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }



// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// let cardsEl = document.getElementById("cards-el")


// function startGame() {

   
//     cardsEl.textContent = "Cards: " + firstCard + " " + secondCard

//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// function newButton() {
//     console.log("Drawing a new card from the deck")

// }



// ADD TO SUM WHEN NEWCARD IS CLICKED 



// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// let cardsEl = document.getElementById("cards-el")


// function startGame() {

   
//     cardsEl.textContent = "Cards: " + firstCard + " " + secondCard

//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// function newCard() {
//     console.log("Drawing a new card from the deck")

//     // 1. Create a card variable, and hard code its value to a number (2-11)
//     let card = 8 


//     // 2. Add the new card to the sum variable 
//     sum += card 

//     // 3. Call startGame()
//     startGame()
// }


// Rename startGame() function 




// let firstCard = 10
// let secondCard = 4
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// let cardsEl = document.getElementById("cards-el")

// // Create a new fucntion called startGame() that calls renderGame()
// function startGame() {
//     renderGame()
// }

// function renderGame() {

//     // render out firstCard and secondCard
//     cardsEl.textContent = "Cards: " + firstCard + " " + secondCard
//     // render out ALL the cards we have 
//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// function newCard() {
//     console.log("Drawing a new card from the deck")

//     let card = 8 


   
//     sum += card 

//     startGame()
// }



// Solving cards problem with array


// let firstCard = 10
// let secondCard = 4
// let cards = [firstCard, secondCard] // array orderd list of items
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// let cardsEl = document.getElementById("cards-el")

// // Create a new fucntion called startGame() that calls renderGame()
// function startGame() {
//     renderGame()
// }

// function renderGame() {

//     // render out firstCard and secondCard
//     cardsEl.textContent = "Cards: " + cards[0] + " " + cards[1]
//     // render out ALL the cards we have 
//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// function newCard() {
//     console.log("Drawing a new card from the deck")

//     let card = 8 


   
//     sum += card 

//     startGame()
// }




// let firstCard = 10
// let secondCard = 4

// // 1. Create a new array - cards - that contains firstCard and secondCard


// let cards = [firstCard, secondCard] 
// let sum = firstCard + secondCard 
// let hasBlackJack = false 
// let isAlive = true
// let message = ""
// let messageEl = document.getElementById("message-el")
// let sumEl = document.querySelector("#sum-el")
// let cardsEl = document.getElementById("cards-el")


// function startGame() {
//     renderGame()
// }

// function renderGame() {

//     // 2. Refer to the cards array when rendering out the cards

//     cardsEl.textContent = "Cards: " + cards[0] + " " + cards[1]
//     sumEl.textContent = "Sum: " + sum
//     if (sum <= 20) {
//         message ="Do you want to draw a new card?"
//     } else if (sum === 21){
//         message ="Woohoo! You've got a Blackjack"
//         hasBlackJack = true
//     } else {
//         message ="You're out of the game!"
//         isAlive = false
//     }
//         messageEl.textContent = message

// }


// function newCard() {
//     console.log("Drawing a new card from the deck")

//     let card = 6


   
//     sum += card 

//     //Push the card to the array 

//     cards.push(card)
//     console.log(cards)

//     renderGame()
// }





let firstCard = 10
let secondCard = 4
let cards = [firstCard, secondCard] 
let sum = firstCard + secondCard 
let hasBlackJack = false 
let isAlive = true
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardsEl = document.getElementById("cards-el")


function startGame() {
    renderGame()
}

function renderGame() {


    cardsEl.textContent = "Cards: "

    // Create a for loop that renders out all the cards isntead of just two 

    for (let i = 0; i < cards.length; i ++) {
        cardsEl.textContent += cards[i] + " "
    }



    
    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message ="Do you want to draw a new card?"
    } else if (sum === 21){
        message ="Woohoo! You've got a Blackjack"
        hasBlackJack = true
    } else {
        message ="You're out of the game!"
        isAlive = false
    }
        messageEl.textContent = message

}


function newCard() {
    console.log("Drawing a new card from the deck")

    let card = 6


   
    sum += card 

    //Push the card to the array 

    cards.push(card)
    console.log(cards)

    renderGame()
}
