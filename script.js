// console.log('Hello');
// // alert('welcome');
// console.log(Math.random());

// const fs = reqiure('fs');
// console.log(process.env);   // evv for node.js


// {
//     var x = 5 ;
//     let y = 10 ;
//     const z = 15 ;
//     y= 20;
//     // z= 25;
//     // console.log(y)
//     // console.log(z)
// }

// let m ;
// m= 20;
// console.log(m);



// {
//     console.log(x)
//     console.log(y)
//     console.log(z)
// }

// console.log(number);
// var number = 55;
const number = 55;



// video 8
// console.log(Number('khih'));
// console.log(parseInt('25'));

// console.log(String('125px'));


// video 9

let score = 70;

if(score >= 85){
    if(score >= 90){
        console.log("grade: ", 'A+');
    }else{
        console.log("grade: ", "A");
    }
}else if(score >= 80){
    console.log("grade: ", 'B');
}else{
    console.log("grade: ", 'D');
}



let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "sunday"
        break;
    case 2:
        dayName = "Monday"
        break;
    case 3:
        dayName = "Tuesday"
        break;
    default:
        dayName= "invaild day"
        break;
}
console.log(dayName);



let age = 16;
let status = age>=18 ? "accepted" : "rejected";
console.log(status);


console.log("5541545px");



// problem solving

function cleanInput(str){
    // check typeof str
    if(typeof str !== "string") return null;

    // remove spaces
    const tirmed = str.trim()
    if(tirmed === '' ) return null;

    // convert 123 || NaN
    const num = Number(tirmed);

    // reject NaN
    if (Number.isNaN(num)) return null;

    return num;
}
console.log(cleanInput('m, '));
