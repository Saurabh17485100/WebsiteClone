console.log("hello world");

let a = 5;
let b = 6;
console.log("sum of a+b", a + b);




let color = "green";

if (color == "rad") {
    console.log("stop");
}
if (color == "yellow") {
    console.log("your are ready");
}
if (color == "green") {
    console.log("your can go");
}




let size = 'h';
if (size == 'xl') {
    console.log("price is 250");
}
else if (size == 'l') {
    console.log("price is 200");
}
else if (size == 'm') {
    console.log("price is 100");
}
else if (size == 's') {
    console.log("price is 50");
}
else {
    console.log("out of stack");

}


let app = "ae";
if (app[0] === "a" && app.length > 3) {
    console.log("this is a good later ");
}
else {
    console.log("this is a not good later ")
}



let day = 5;

switch (day) {
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thirsday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("sunday");
        break;
    default:
        console.log("plase type vailid number");
}


alert("sothing is wrong");

console.error("this line error");
console.warn("this line warning msm");
let name= prompt("enter you name");
console.log(name);