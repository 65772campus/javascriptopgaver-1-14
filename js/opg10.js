const STEP = 10;
const pacman = document.getElementById("pacman");

let x = 50;
let y = 50;

function move(dx, dy) {
    x += dx;
    y += dy;

    pacman.style.left = x + "px";
    pacman.style.top  = y + "px";
}



const arrows = {
    left: document.getElementById('venstre'),
    right: document.getElementById('hoejre'),
    up: document.getElementById('op'),
    down: document.getElementById('ned')
};

// clicks
arrows.left.addEventListener('click',  () => move(-STEP, 0));
arrows.up.addEventListener('click',    () => move(0, -STEP));
arrows.down.addEventListener('click',  () => move(0, STEP));
arrows.right.addEventListener('click', () => move(STEP, 0));

document.addEventListener("keydown", e => {
    switch (e.key) {
        case "ArrowLeft":  move(-STEP, 0); break;
        case "ArrowRight": move(STEP, 0);  break;
        case "ArrowUp":    move(0, -STEP); break;
        case "ArrowDown":  move(0, STEP);  break;
    }
});


