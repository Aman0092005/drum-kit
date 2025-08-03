var btn = document.querySelectorAll("button");

btn[0].addEventListener("click", tom1);
btn[1].addEventListener("click", tom2);
btn[2].addEventListener("click", tom3);
btn[3].addEventListener("click", tom4);
btn[4].addEventListener("click", snare);
btn[5].addEventListener("click", crash);
btn[6].addEventListener("click", kick);


function tom1()
{
    var audio = new Audio("sounds/tom-1.mp3");
    audio.play();
    // this.style.color="white";
    document.querySelector(".w").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[0].classList.remove("pressed");
},100)
}
 

function tom2()
{
    var audio = new Audio("sounds/tom-2.mp3");
    audio.play();
    document.querySelector(".a").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[1].classList.remove("pressed");
},100)
}
 
function tom3()
{
    var audio = new Audio("sounds/tom-3.mp3");
    audio.play();
    document.querySelector(".s").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[2].classList.remove("pressed");
},100)
}
 
function tom4()
{
    var audio = new Audio("sounds/tom-4.mp3");
    audio.play();
    document.querySelector(".d").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[3].classList.remove("pressed");
},100)
}
 
function snare()
{
    var audio = new Audio("sounds/snare.mp3");
    audio.play();
    document.querySelector(".j").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[4].classList.remove("pressed");
},100)
}
 
function crash()
{
    var audio = new Audio("sounds/crash.mp3");
    audio.play();
    document.querySelector(".k").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[5].classList.remove("pressed");
},100)
}
 

function kick()
{
    var audio = new Audio("sounds/kick-bass.mp3");
    audio.play();
    document.querySelector(".l").classList.add("pressed");

    setTimeout(function () {
    document.getElementsByClassName("drum")[6].classList.remove("pressed");
},100)
}
 





document.addEventListener("keydown",function (event){
if(event.key == "w")
{
    var audio = new Audio("sounds/tom-1.mp3");
    audio.play();   
}
else if(event.key == "a")
{
    var audio = new Audio("sounds/tom-2.mp3");
    audio.play();
}
else if(event.key == "s")
{
    var audio = new Audio("sounds/tom-3.mp3");
    audio.play();
}
else if(event.key == "d")
{
    var audio = new Audio("sounds/tom-4.mp3");
    audio.play(); 
}
else if(event.key == "j")
{
    var audio = new Audio("sounds/snare.mp3");
    audio.play();
}
else if(event.key == "k")
{
    var audio = new Audio("sounds/crash.mp3");
    audio.play();
}
else if(event.key == "l")
{
    var audio = new Audio("sounds/kick-bass.mp3");
    audio.play();
}

var activeButton = document.querySelector("."+event.key)

activeButton.classList.add("pressed");

setTimeout(function () {
    activeButton.classList.remove("pressed");
},100)

} )





// for(var i = 0;i<btn.length;i++)
//     btn[i].addEventListener("click",myFun);

// function myFun()
// {
// var audio = new Audio("sounds/tom-1.mp3");
// audio.play();
// }