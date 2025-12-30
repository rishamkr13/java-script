let div = document.querySelector("div");
console.log(div)
let para= document.querySelector("p");
console.log(para.getAttribute("class"))  //to get the attrbute value

 let pa= document.querySelector("p");
 console.log(pa.setAttribute("class", "newClass"))  //it will chagne the "class" name to "newClass"


//  to select the style of css in js
document.querySelector("div").style.backgroundColor="green";

document.querySelector("div").style.fontSize="23px";  //it will give the fontsize of 23px 

document.querySelector("div").innerText="hello" //it will give replace the text in the box to "hello"

// DOM MANIPULATION
// let el=document.createElement("div");
// 1.node.append(el)  adds at the end of the node
// 2.node.prepend(el) - adds at the start of the node
// 3.node.before(el)- add before the node
// 4.node.after(el)- adds after the node
// 5. node.remove() - removes the node

let button=document.createElement("button")
button.innerText="click me!";
let a=document.querySelector("div");
a.append(button)


// setAttribute is used to overwrtie the previous class name and the css/style of that classs name
// so we use classList to not to overwrite it