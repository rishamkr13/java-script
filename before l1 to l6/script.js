// alert("apna college")
console.log(window);
console.log("hello");
window.console.log("ehll"); 
// window.alert("ehllo"); this creates an alert at the starting of the window
// document.body.childNodes[1].innerText = "abdd";

// selecting with id
let header=document.getElementById("heading");
console.log(header);

// selecting with class- is used to access all the class
let headings= document.getElementsByClassName("headings");
console.log(headings);

// /selecting with id- is used to acces al;l teh id
let button=document.getElementById("myid");
console.log(button);

// selecting with the tag
let para= document.getElementsByTagName("p");
console.log(para);

// we can se wuery selector for myid,myclass and tag
// we can pass all there three and it will automatically etect these

let q1FirstElement=document.querySelector("p"); //tag
console.log(q1FirstElement);   // if we want first element

let allQuery=document.querySelectorAll("p")  //tag
console.log(allQuery); //if we want all element

let q1First=document.querySelector("headings"); //class
console.log(q1First);   // if we want first element

let allQ=document.querySelectorAll("headings")  //class
console.log(allQ) ; //if we want all element

 let butt=document.querySelector("#id");
 console.log(butt);

 let  para1=document.getElementsByTagName("p");
console.dir(para1)

let Firstelements= document.querySelector("p");
console.dir(Firstelements)

let Allelements= document.querySelector("p");
console.dir(Allelements)

console.dir(document.body.firstChild);
// give the dir of the first child of the body 

let child=document.querySelector("div").children;
console.dir(child)  
// it will give all the child info aboout the div as we have use the  queryselector

let inn = document.querySelector("div").innerText
console.dir(inn)  //it shows all the inner text of hte div elements present in the div of the body

let inn1=document.querySelector("div").innerHTML
console.dir(inn1)

let h1=document.querySelector("h1")
h1.innerText=h1.innerText + " from mine"