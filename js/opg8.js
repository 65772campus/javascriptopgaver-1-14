let seasonimage = document.querySelector("#seasonimage img") // bruger hashtag for at vælge et ID
let seasontext = document.querySelector("#seasontext") // bruger hashtag for at vælge et ID

window.onload = updateSeasonContent

function updateSeasonContent() {
    const month = new Date().getMonth(); // 0 = January, 1 = February, ..., 11 = December
    let season = "";
    if (month >= 2 && month <= 4) {
        season = "spring";
        seasonimage.src = "./Img/spring.jpg"
        seasontext.textContent = "It is springtime! Flowers are blooming."
    } else if (month >= 5 && month <= 7) {
        season = "summer";
        seasonimage.src = "./Img/summer.jpg"
        seasontext.textContent = "It is summertime! Time for the beach."
    } else if (month >= 8 && month <= 10) {
        season = "autumn";
        seasonimage.src = "./Img/autumn.jpg"
        seasontext.textContent = "It is autumn! Leaves are falling."
    } else {
        season = "winter";
        seasonimage.src = "./Img/winter.jpg"
        seasontext.textContent = "It is winter! Stay warm."
    }
    console.log("Current season:", season);
}