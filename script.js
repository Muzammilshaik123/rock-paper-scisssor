let userScore=0;
let computerScore=0;

const choices= document.querySelectorAll(".choice");

const msg= document.querySelector("#message");

const genCompChoice=()=>{
    const options =["rock","paper","scissors"];
    //rock , paper , scissors
    const randomIdx=Math.floor(Math.random()*3);
    return options[randomIdx];
}

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText= userScore;
        msg.innerText=  `you win !! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    } else{
        computerScore++;
        compScorePara.innerText= computerScore;
         msg.innerText=  `you lose !! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const drawGame=()=>{
    msg.innerText="The game was draw. play again";
    msg.style.backgroundColor="black";
    
}

const playGame =(userChoice)=>{
    console.log(`user choice = ${userChoice}`);
    //generate computer choice
    const compChoice = genCompChoice();
    console.log(`comp choice = ${compChoice}`);

    if(userChoice === compChoice){
        //draw game
        drawGame();
    } else{
        let userWin = true;
        if(userChoice ==="rock"){
            //paper , scissors
            userWin=compChoice==="paper"? false:true;
        } else if(userChoice==="paper"){
            //rock,paper
            userWin=compChoice==="scissors"?false:true;
        } else{
            //rock,paper ->comp
            userWin= compChoice=== "rock"?false: true;

        }
        showWinner(userWin, userChoice, compChoice);
    }

}

choices.forEach((choice)=>{
choice.addEventListener("click",()=>{
    const userChoice= choice.getAttribute("id");
    playGame(userChoice);
})
});