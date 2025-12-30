// arithematic operator
let m=2;
let b=34;
console.log("m+b=", m+b);
console.log("m-b=", m-b);
console.log("m*b=", m*b);
console.log("m/b=", m/b);
console.log("m%b=", m%b);
console.log("m**b=", m**b);

// unary operator
let n=2;
let o=3;
o++;
console.log(o);
n++;
console.log(n);

// assignemetn operator
let v=2;
v**=4; //a=a**4;
console.log(v);

// logical operator
let c=5;
let x=3;
let cond1= c>x;
let cond2= x==3;
console.log(cond1&&cond2);

// conditonal statement
let mode="white"
if(mode=="dark-mode"){
    console.log("ok");
}else{
    console.log("not ok");
}

let z=34;
if(z<3){
    console.log("yes it is true");
}else if(z==34){
    console.log("hmm");
}else{
    console.log("ohh yeahh");
}

// ternary operator
// age>18 ? "adutl" : "not adult";

let q=3;
let result=q>1 ? "yes":"no";
console.log(result);

let w=3;
q<1 ? console.log("yes"):console.log("no");

// take input from consol with prompt
let qname=prompt("ehllo");
console.log(qname);

let num=prompt("enter the number");
if(num%2==0){
    console.log("yes thsi is multiple of 2");
}else{
    console.log("no");
}
