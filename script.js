let score=JSON.parse(localStorage.getItem('score')) || {
    wins:0,
    losses:0,
    ties:0,
}
if(score===null){
    score={
        wins:0,
        losses:0,
        ties:0,
    }

}
updateScore();

function compguess(){
    let comchoice='';
    let num=Math.random();
    if(num>0 && num<1/3){
        comchoice='Rock';
    }else if(num>1/3 && num<2/3){
        comchoice='Paper';
    }else if(num>2/3 && num<1){
        comchoice='Scissor';
    }
    return comchoice;
}

function game(playerMove){
    let computerchoice=compguess();
    result=''
    if(playerMove==='Rock'){
        if(computerchoice==='Rock'){
            result='Tie'
        }else if(computerchoice==='Paper'){
            result='You Lose'
        }else if(computerchoice==='Scissor'){
            result='You Win'
        }
    }else if(playerMove==='Paper'){
        if(computerchoice==='Rock'){
            result='You Win'
        }else if(computerchoice==='Paper'){
            result='Tie'
        }else if(computerchoice==='Scissor'){
            result='You Lose'
        }
    }else if(playerMove==='Scissor'){
        if(computerchoice==='Rock'){
            result='You Lose'
        }else if(computerchoice==='Paper'){
            result='You Win'
        }else if(computerchoice==='Scissor'){
            result='Tie'
        }
    }
    if(result==='You Win'){
        score.wins+=1;
    }else if(result==='You Lose'){
        score.losses+=1;
    }else if(result==='Tie'){
        score.ties+=1
    }

    localStorage.setItem('score',JSON.stringify(score));
    document.querySelector('.choose').innerHTML=`You Choose: ${getEmoji(playerMove)} | Computer Choose: ${getEmoji(computerchoice)}`;
    document.querySelector('.result').innerHTML=result;
    document.querySelector('.result').className='result '+(result==='You Win'?'win':result==='You Lose'?'lose':'tie');
    updateScore();
}
function getEmoji(move) {
    return document.querySelector(`#${move}`).innerHTML;
}
function updateScore(){
        document.querySelector('.gscore').innerHTML=`Total Wins: ${score.wins}    Total Loses: ${score.losses}   Total Ties: ${score.ties}`
}
function resetScore() {
    score = { wins: 0, losses: 0, ties: 0 };
    localStorage.removeItem('score');
    updateScore();
}
