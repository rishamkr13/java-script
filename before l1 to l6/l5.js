function myfunction(){
    console.log("hi! risham this side");
    console.log("hello");
}
myfunction();

// passing parameter
function h(a,n){
    // here the parameter is "a"
    console.log(a,n);
}
// here we pass the argument
h("risham",90);   

// write funcction to calculate the sum of two numbers
function a(a,b){
    let sum = a+b;
    console.log(sum);
}
a(312,634);
// we pass parameter int eht function
// and at the time of acalling funtion we pass argument
// modern js
const arroSum = (ar,br) => {
    console.log(ar+br);
};

const mul=(arr,brr) => {
//   here we can write also return arr*brr;
    console.log(arr*brr);
};

function countVowels(str){
    let count=0;
    for(const char of str){
        if(char=="a"||char=="e"||char=="i"||char=="0"||char=="u"){
            count++;
        }
    }
    return count;
}
// use of ForEach
let arr=[1,2,3,4,5];
arr.forEach(function printval(val){
    console.log(val);
});
// or we ccan write it as
arr.forEach((val)=>{
    console.log(val);
});

let ar=[1,2,3,4,5,6,7];

let evenArr = arr.filter((val) =>{
    return val % 2==0;
});

console.log(evenArr);

const output = arr.reduce((res,curr) =>{
    return res+curr;
});
console.log(output);