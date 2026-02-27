// 1. deposition of user amount
// 2. number of lines to bet on
// 3. collection of bet amount 
// 4. spin slot machine
// 5. check if the user has won
// 6. give user winnings based on the number of lines
// 7. display of the user amount

var c1=1;
var c2=2;
var c3=3;

var playerDeposit = 0;
var playerlines = 0;
var playerBet = 0;

//Initialises initial deposit amount
const deposit = () => {
    var userDeposit = document.getElementById("balance-input").value; 
    var userDepositNumber = parseFloat(userDeposit);

    while (isNaN(userDepositNumber) || userDepositNumber <= 0){
        alert('Enter valid deposit');
        document.getElementById("balance-input").value = '';
        return 0;
    }
    playerDeposit = userDepositNumber;
    console.log(playerDeposit);
    return userDepositNumber;
}

//Initialises no. of lines to bet on
const lines = () => {
    var linesInput = document.getElementById("line-input").value;
    var linesPicked = parseFloat(linesInput);

    while (isNaN(linesPicked) || linesPicked < 1 || linesPicked > 3){
        alert('Enter valid line value');
        document.getElementById("line-input").value = '';
        return 0;
    }
    playerlines = linesPicked;
    console.log(playerlines);
    return linesPicked;
}

//Initialises bet amount placed
const userBet = () => {
    var betAmount = document.getElementById("bet-input").value;
    betAmount = parseFloat(betAmount);

    while (isNaN(betAmount) || betAmount > playerDeposit || betAmount <= 0){
        alert('Enter valid bet amount');
        document.getElementById("bet-input").value = '';
        return 0;
    }
    console.log(betAmount);
    playerBet = betAmount;
    document.getElementById('bet-placed').textContent = 'Bet placed: '+playerBet;
    document.getElementById('final-res').textContent = ' ';
    playerDeposit = playerDeposit - playerBet;
    document.getElementById('balance-input').value = playerDeposit;
    fire();
    return betAmount;
}

//For spinning of reel 1
const roll1 = () => {
    c1=parseInt(c1);
    if (c1==3) c1=1;
    else c1++;

    document.getElementById('c1').src = 'assets/slot-symbol'+c1+'.png';
}

//For spinning of reel 2
const roll2 = () => {
    c2=parseInt(c2);
    if (c2==3) c2=1;
    else c2++;

    document.getElementById('c2').src = 'assets/slot-symbol'+c2+'.png';
}

//For spinning of reel 3
const roll3 = () => {
    c3=parseInt(c3);
    if (c3==3) c3=1;
    else c3++;

    document.getElementById('c3').src = 'assets/slot-symbol'+c3+'.png';
}

//For obtaining result of bet and the winnings if any
function fire() {
    const firstRoll = setInterval(roll1, 5);
    const secondRoll = setInterval(roll2, 5);
    const thirdRoll = setInterval(roll3, 5);

    var res1 = 0;
    var res2 = 0;
    var res3 = 0;

    setTimeout(() => {
        clearInterval(firstRoll);
        res1 = Math.floor(Math.random()*3)+1;
        document.getElementById('c1').src = 'assets/slot-symbol'+res1+'.png';
    }, 1000);

    setTimeout(() => {
        clearInterval(secondRoll);
        res2 = Math.floor(Math.random()*3)+1;
        document.getElementById('c2').src = 'assets/slot-symbol'+res2+'.png';
    }, 2000);

    setTimeout(() => {
        clearInterval(thirdRoll);
        res3 = Math.floor(Math.random()*3)+1;
        document.getElementById('c3').src = 'assets/slot-symbol'+res3+'.png';
        console.log(res1,res2,res3);
        if (res1===res2 && res2===res3){
            document.getElementById('final-res').textContent = 'Bet landed. Balance Updated';
            playerDeposit = playerDeposit + playerBet * playerlines * 2;
            document.getElementById('balance-input').value = playerDeposit;
        }
        else{
            document.getElementById('final-res').textContent = 'Bet failed.';
        }
    },3000);
}


