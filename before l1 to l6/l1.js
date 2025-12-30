console.log("heloo");

full_name = " tonny strk"
console.log(full_name);

fname = "risham";
fName = "hello mister";
console.log(fname);
console.log(fName);

let age=24; 
console.log(age);
age =34;
age=35; // the updated value will be age =35
console.log(age);

const ag=23;
// ag=34;  // here we cant use age "ag" keyword 
console.log(ag);
 
const pi = 3.14; // here we defined pi =3.24 which will be constant throughout 
console.log(pi);

let a; // here we didnt intilize a to some value thats why it will show undefined in the console
console.log(a);

{
    let a=5;
    console.log(a); // here "{}" this is called block in whcih we initialize a so it will be only for this block
}
{
    let a =34;
    console.log(a);
}

fname= 34; // check the type of fname (is it string or number)

const student={ //they are key value pairs
    fullName: "sikha", //in the console we can access only fullName by ( student["fullName"])
    age:20,
    cgpa:9.3,
    isPass:"true",
}; //defining an object
student["age"]=student["age"]+1;//this is to increase the value of age outside the object declaration
student["fullName"]="risham";
console.log(student["isPass"]);
console.log(student.isPass);// they both are same
console.log(student.age);
console.log(student.fullName);

//question
const product={
     title:"ball Pen",
     rating:4,
     offer:5,
     price: 270,
};
console.log(product);