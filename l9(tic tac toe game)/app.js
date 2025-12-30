let box=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let newGame=document.querySelector("#new-btn");


let turn0=true;

const resetGame=()=>{
    turn0=true;
    enableBox();
    msgContainer.classList.add("hide");
}
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

box.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0==true){
            box.innerText="o";
            turn0=false;
        }else{
            box.innerText="x";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    })
})


const showWinner=(winner)=>{
     msg.innerText=`congrats winner is ${winner}`;
     msgContainer.classList.remove("hide");
     disabledBox();
}


const disabledBox=()=>{
    for(let bo of box){
        bo.disabled=true;
    }
}


const enableBox=()=>{
    for(let bo of box){
        bo.disabled=false;
        bo.innerText="";
    }
    
}


const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1val=box[pattern[0]].innerText;
        let pos2val=box[pattern[1]].innerText;
        let pos3val=box[pattern[2]].innerText;

        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val==pos2val&& pos2val==pos3val){
                console.log("winner",pos1val);
                showWinner(pos1val);
            }
        }
    }
}

newGame.addEventListener("click",resetGame);
  reset.addEventListener("click",resetGame);