const text = document.querySelector('.rainbowText');

text.style.position = 'absolute';
text.style.left = '100px';
text.style.top = '100px';
text.style.fontSize = '48px';
text.style.fontweight = 'bold';
text.style.cursor = 'grab';
text.style.userSelect = 'none';

let hue = 0;

function animateRainbowText() {
    hue = (hue + 1) % 360;
    text.style.color = `hsl(${hue}, 100%, 50%)`;
    requestAnimationFrame(animateRainbowText);
}

animateRainbowText();

let dragging = false;
offsetX = text.offsetWidth / 2;
offsetY = text.offsetHeight / 2;


text.addEventListener('mousedown', (e) => {
    dragging = true;
    offsetX = e.clientX - text.offsetLeft;
    offsetY = e.clientY - text.offsetTop;
    text.style.cursor = 'grabbing';
});

document.addEventListener('mouseup', () => {
    dragging = false;
    text.style.cursor = 'grab';
});

document.addEventListener('mousemove', (e) => {
    if (!dragging) return;

        text.style.left = '${e.clientX - offsetX}' + 'px';
        text.style.top = '${e.clientY - offsetY}' + 'px';
    });



    let targetX = 550;
    let targetY = 100;
    let currentX = 100;
    let currentY = 100;

document.addEventListener("mousemove", (e) => {
  if (!dragging) return;

  targetX = e.clientX - offsetX;
  targetY = e.clientY - offsetY;
});

function animateMovement() {
  currentX += (targetX - currentX) * 0.15;
  currentY += (targetY - currentY) * 0.15;

  text.style.left = `${currentX}px`;
  text.style.top = `${currentY}px`;

  requestAnimationFrame(animateMovement);
}

animateMovement();

