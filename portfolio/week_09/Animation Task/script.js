//Exercise 1 - Moving a DIV Box

const btn = document.getElementById("button1");

let divPos = 0;
btn.addEventListener("click", function()
{
    divPos += 50;
    let box1 = document.getElementById("div1");
    gsap.to(box1, {
        x: divPos,
        duration: 1,
    });
});

//Exercise 2 - Animating with a timeline


const btnPlay = document.getElementById("play")
const btnPause = document.getElementById("pause")
const btnReverse = document.getElementById("reverse")
const btnRestart = document.getElementById("restart")

let box2 = document.getElementById("div2");

let tl = gsap.timeline();
tl.to(box2, {x: 200, duration: 1});
tl.to(box2, {scale: 1.5, duration: 1});
tl.to(box2, {y: 200, duration: 1});
tl.to(box2, {rotation: 720, duration: 1});
tl.to(box2, {x:0, y: 0});

btnPlay.addEventListener("click", function() {
    tl.play();
})
btnPause.addEventListener("click", function() {
    tl.pause();
})
btnReverse.addEventListener("click", function() {
    tl.reverse();
})
btnRestart.addEventListener("click", function() {
    tl.restart();
})