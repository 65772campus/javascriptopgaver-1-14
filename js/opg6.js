const img = document.querySelector("img")

img.addEventListener("mouseover", changeImage)
img.addEventListener("mouseout", resetImage)



function changeImage() {
    img.src = "/img/tt2.gif"
}

function resetImage() {
    img.src = "/img/tt1.gif"
}


