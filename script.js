
//When you click the button
document.getElementById('form').onsubmit = function() {
//You see what user typed or wrote
let name = document.getElementById('name').value;
let age = document.getElementById('age').value;

//save my code in local storage
localStorage.name = name;
localStorage.age = age;

//result
let result = "Hi" + name + "! You are " + (age * 12) + " months old!";
if(age >17) {
    result += "Adult!";
} else {
    result += "Kid!";
}
result += "<div>Happy coding!</div>";

document.getElementById('out').innerHTML = result;
document.getElementById('out').style.display = "block";
}
