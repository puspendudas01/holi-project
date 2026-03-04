function moveRandomEl(elm) {
  elm.style.position = "absolute";
  elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
  elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

const moveRandom = document.querySelector("#move-random");

moveRandom.addEventListener("mouseenter", function (e) {
  moveRandomEl(e.target);
});

const carousel = document.getElementById("carousel")
const cards = document.querySelectorAll(".card")

let angle = 0
const step = 360 / cards.length
const radius = 250

function setup(){

    cards.forEach((card,i)=>{

        const rotate = step * i

        card.style.transform =
        `rotateY(${rotate}deg) translateZ(${radius}px)`

    })

}

function rotate(dir){

    angle += step * dir

    carousel.style.transform =
    `rotateY(${angle}deg)`

}

setup()