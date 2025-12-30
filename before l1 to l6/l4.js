// array
let marks=["hello","world","i","am","learning","js"];
console.log(marks);
console.log(marks[0]);
console.log(marks.length);
for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}

// for of loop
for(let el of marks){
    console.log(el);
}

for(m of marks){
    console.log(m.toUpperCase());
}
 
// arra(y methods
// push(), pop(),toString()
let items=["pop","potatoes","even","odd","side chickes","toys with him"];
for(let i of items){
console.log(i);
}
items.push("me","aerty","mer");
for(m of items){
console.log(m);
}
items.pop();

let marks1=[98 , 3,34 ,34];
console.log(marks1.toString());

 let marvelHeroes=["spiderman", "ironman","hulk"];
 let dcHeroes=["superman","batman"];
 let heroes=marvelHeroes.concat(dcHeroes);
 for(h of heroes){
 console.log(h);
 }

//  unshift - add elemetns in teh start
// shift - delet from start
