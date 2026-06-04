let firstcard = 2
let secondcard = 10
let sum =  firstcard + secondcard
let hasBlackJack = false
let isAlive = true
let message = ""
if (sum <= 20){
   message ="do you want to draw a new card "
}
else if(sum === 21){
    message ="wohoo ! you have gotten a blackjack"
    hasBlackJack = true
}
else{
    message = "you're out of the game"
    isAlive = false
}
console.log(hasBlackJack)
console.log(isAlive)
console.log(message)
// cash out 