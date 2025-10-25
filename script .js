function showAlert() {
    alert("Thanks for visiting the SBA Website. ");
    console.log("Thanks for visiting Us.");
}
link = document.getElementsByClassName("menu");
console.log(link.length);
for (var i = 0; i < link.length; i++) {
    link[i].addEventListener('click', function () {
        document.getElementById("navigation").style.visibility = 'hidden';
        console.log("menu clicked");
    });
}
menu = document.getElementById("navigation");
document.addEventListener('click', function () {
    if (!menu.contains(event.target)) {
        console.log("screen clicked");
        document.getElementById("navigation").style.visibility = 'visible';
    }
    else {
        console.log("menu clicked");
    }

});