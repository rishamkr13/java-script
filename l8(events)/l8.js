
let btn1= document.querySelector('#btn1');
// btn1.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.cliendY);
//     console.log("button 1 was clcked")
// };

btn1.addEventListener("click", ()=>{
    console.log("button1 was clicked")
})

btn1.addEventListener("click", ()=>{
    console.log("button1 was clicked- handler 2")
})
let div= document.querySelector("div");
div.onmouseover=()=>{ 
    console.log("hoverd on the box")
};


// this is used to change the background color
let change=document.querySelector("#change");
let mode="light";

change.addEventListener("click", ()=>{
    if(mode=="light"){
        mode="dark";
        console.log("dark")
        document.querySelector("body").style.backgroundColor="black";
        change.style.color="white";
        
    }else{
        mode="light";
        console.log("white")
        document.querySelector("body").style.backgroundColor="white"
         change.style.color="black";
    }
})