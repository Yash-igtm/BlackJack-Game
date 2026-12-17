 // let randomNumber = Math.floor( Math.random()*6 ) + 1
let isalive = true
let firstcard = getrandomcard()
let secondcard = getrandomcard()
let sum = firstcard + secondcard
let hasblackjack = false

let cards = [firstcard, secondcard]

let messageEL = document.getElementById("message-el")
let sumEL = document.getElementById("sum-el")
let CardsEL = document.getElementById("cards-el")
let playerEL = document.getElementById("player-details")

console.log(messageEL)
console.log(sumEL)
console.log(CardsEL)
console.log(playerEL)



// let hasblackjack = false
// let isalive = false
let message = " "

let player = {
    name: "Yash: ",
    chips: 150
}


function startgame()
{
rendergame()

}

function rendergame() {
CardsEL.textContent = "Cards : " //when i click on new card cardsEL content resets to this and then following for loop prints a new array after the newcard is added
// CardsEL.textContent = "Cards :" + " " + firstcard + secondcard + newcard (previous method without arrays usage)
     for(let i = 0; i<cards.length; i++)  
    {
               CardsEL.textContent += cards[i] + " "       // the added newcard doesnt show undefined while page is displayed for the first two cards
    }
sumEL.textContent = "Sum : " + " " + sum
playerEL.textContent = player.name + " " + player.chips + "$"

if (sum < 21) {

messageEL.textContent = "oops thats not a blackjack, You are still in the game. Draw a new card"
                  //  console.log("do you want to draw a new card")
                               hasblackjack = false
                     isalive = true
}
else if (sum ===  21) {
    messageEL.textContent = "You are alive and have got the blackjack!!" // console.log("congrats, you got it!!")
                          hasblackjack = true
                            isalive = true
}
else if (sum > 21) {
                      // console.log("Sorry, youre out of the game😭")
      messageEL.textContent = "sorry thats not a blackjack and you are out of the game"               
          hasblackjack = false 
  isalive = false
}
}
      console.log(message)        // let blackstr = "does he have black jack, true or false" + ": " + hasblackjack
               // console.log(blackstr)
               // let alivestr = "He is Alive, True or False" + ": " + isalive
               // console.log(alivestr)


      // function saveEL() {

   //  messageEL.textContent = "Message : " + " " + message
    // sumEL.textContent = "sum : " + " " + sum
// }

function newcardbro()

{

    if (isalive == true && hasblackjack == false) {  // the if() condition helps in executing particular blocks of functions/buttons
       // only when a prerequired condition is met
        let newcard = getrandomcard()
        sum += newcard
        cards.push(newcard)           // never declare a variable ( let x = blah blah) inside a function or {  }
        rendergame()
    }
}

function getrandomcard()

{
    return Math.floor( Math.random()*13 ) + 1
}
