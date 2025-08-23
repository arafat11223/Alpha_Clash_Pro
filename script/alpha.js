// function play()
// {
//     // 1.hide the home screen
//     const homescreen=document.getElementById("home-screen");
//     homescreen.classList.add("hidden");
//     // 2.show the play ground
//     const playground=document.getElementById("play-ground");
//     playground.classList.remove("hidden");
// }
function handleKeyboardButtonPress(event) {
    const playerPressed = event.key;
    console.log("player pressed: ", playerPressed);
    //if player pressed esc then quit
    if (playerPressed === "Escape") {
        gameOver();
        
    }
    // get the expected alphabet to press
    const currentAlphabetElement = document.getElementById('current-alphabet');
    const currentalphabet = currentAlphabetElement.innerText;
    const expectedAlphabet = currentalphabet.toLowerCase();
    if (playerPressed === expectedAlphabet) {
        console.log("correct key pressed");
        console.log('you pressed the correct key', expectedAlphabet);

        const currentScore = getTextElementById('current-score');
        const updateScore = currentScore + 1;
        setTextElementById('current-score', updateScore);
        //--------------------------------
        //// update score
        //// 1. get the current score
        // const currentScoreElement=document.getElementById("current-score");
        // const currentScoreText=currentScoreElement.innerText;
        // const currentScore=parseInt(currentScoreText);
        // console.log("current score text is: ", currentScore);
        //// 2.increament the score by 1
        //const newScore=currentScore+1;
        //// show the update score
        //currentScoreElement.innerText=newScore;

        //start a new round
        removebgcolorById(expectedAlphabet);
        ContinueGame();
    }
    else {
        console.log("wrong key pressed");
        const currentLife = getTextElementById('current-life');
        const updateLife = currentLife - 1;
        setTextElementById('current-life', updateLife);
        if (updateLife == 0) {

            gameOver();
        }
        // removebgcolorById(expectedAlphabet);
        // ContinueGame();




        // update life
        // 1. get the current life
        // const currentLifeElement=document.getElementById("current-life");
        // const currentLifeText=currentLifeElement.innerText;
        // const currentLife=parseInt(currentLifeText);
        // console.log("current life text is: ", currentLifeText);
        // 2.decrement the life by 1
        // const newLife=currentLife-1;
        // 3.show the updated life
        // currentLifeElement.innerText=newLife;

    }
}
// capture keyboard input
document.addEventListener('keyup', handleKeyboardButtonPress)
function ContinueGame() {
    // create a random alphabet
    const alphabet = getRandomAlphabet();
    console.log("your random alphabet is: ", alphabet);
    // show the alphabet on the screen
    const currentAlphabetElement = document.getElementById("current-alphabet");
    currentAlphabetElement.innerText = alphabet;
    // set the background color of the alphabet
    setbgcolorById(alphabet);
}
function play() {
    //hide everything show only play ground
    hideElementById("home-screen");
    hideElementById("score");
    showelementbyid("play-ground");
    //reset score and life
    setTextElementById('current-life', 5);
    setTextElementById('current-score', 0);

    ContinueGame();
}
function gameOver() {
    console.log('game over');
    hideElementById('play-ground');
    showelementbyid('score');
    const lastscore = getTextElementById('current-score');
    //lastscore.innerText = getTextElementById('current-score');
    setTextElementById('game-score', lastscore);

    //clear the last selected alphabet highlight
    const currentAlphabet = getElementTextById('current-alphabet');
    console.log(currentAlphabet);
    removebgcolorById(currentAlphabet);

}