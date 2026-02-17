//concatenate some strings chapter 8
document.getElementById("concatenate").onclick = function() {
    let message = "Good Morning "
    let name = "Talha" 
    let last = "!"

    alert(message + name + last)
}


//Ask name from the user
document.getElementById("askname").onclick = function() {
    let name = prompt("Name");
    alert("Thanks" + " " + name);
}


//output
document.getElementById("output").onclick = function() {
    let firstname = "Talha "
    let lastname = "shoaib"
    let fullname = firstname + lastname;
    let name = prompt("name")
}


//Chapter 11 if else
var num3 = 40
var num4 = 30
if (num3 <= num4) {
    alert("num3 is  eqal num4")
} else {
    alert("num3 is not eqal num4")
}


//chapter 12 if else if
document.getElementById("if else if").onclick = function() {
    var num1 = prompt("Please enter number values")
    var num2 = 10;


    if (num1 >= num2) {
        alert("Yes large your condition in true")
    }
     else if (num1 == num2) {
        alert ("yes eqal your condition is true")
    }
     else if (num1 <= num2) {
        alert ("your small condition is true")
    }
     else {
        alert ("thanks")
     }
}




//Chapter13 Testing sets and conditions
document.getElementById("Testingsetsandconditions").onclick = function() {
    var age = prompt("your age?");
    var weight = prompt("your weight?");

    if (age >= 18 && weight >= 70) {
        alert("your's a smart man.");
    }
    else if (age >= 18 && weight > 70) {
        alert("your's a fat guy");
    }
    else {
        alert("your's a baby.");
    }
} 

