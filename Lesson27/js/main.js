function showMessge() {
    //alert("This is a function");
}

showMessge();

function sum(number1, number2) {
    return number1 + number2;
}

console.log(sum(25, 5));

function toCelsius(f) {
    return (5/9) * (f- 32);
}

console.log("54 fahrenheit is " + toCelsius(54) + " Celsius");

var result = toCelsius(54);

console.log("54 fahrenheit is " + result + " Celsius");

function dsFunction(){
    var localVar = "This is Digital School";
    //alert(localVar);
}

dsFunction();

function toSeconds(minutes){
    return minutes *60;
}

console.log(toSeconds(60));

function triangleArea(baselebgth, height){
    return 0.5 * baselebgth * height
}

console.log(triangleArea(5, 7));

var car = {
    name: "BMW",
    color: "Red",
    year: 2023,
    kilometers: 0,
    startEngine: function(){
        alert("Vrooom!");
    },
    get getKilometers(){
        return this.kilometers;
    },
    set setKilometers(km){
        this.kilometers = km;
    }   
}   