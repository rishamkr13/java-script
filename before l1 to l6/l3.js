
for(let t=0;t<=2;t++){
    console.log("hello");
}

let sum=0;
for(let i=1;i<4;i++){
    sum+=i;
}
console.log(sum);

let s=0;
while(s<4){
    console.log("s");
    s++;
}

// for-of loop- we dont use it for obj ,we use it for string 
let str='risham';
// calculat ehe length of string
let len=0;
for(let i of str){
    len++;
}
console.log(len);


// for in loop
let student={
    name:"risham kumar",
     age:20,
     phNo:93
}
for(let i in student){
    console.log(i,"->",student[i]);
}

// guessing game
// let gameNumber=34;
// let userNumber=prompt("enter the number:");
// while(userNumber!=gameNumber){
//     userNumber=prompt("you guessed it wrong. gues it again");
// }
// console.log("congrats bro , you guess it right");

let ri="risham";
let to="college";  //to.length
console.log(ri[0]);

let sentence = ` hello im risham kumar and im in 3rd year of college`;

// template literal
let obj={
    item:"pen",
    price:"230"
}
let output=`the cost of ${obj.item} is ${obj.price} ruppes`;
console.log(output);

let n="risham";
let newStr=str.toUpperCase(); //also there is (str.toLowerCase)
console.log(newStr);
// or
str=str.toUpperCase()
console.log(str)

let a="        risham";
console.log(a.trim()); //remove all teh white spaces

// str.slice(strat,end?) //return part of the string
// str.concat(str2) //joins str2 with strt1
// str.replace(searchval,newval);
// str.charAt(idx);

