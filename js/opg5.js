let answer = document.querySelector("#svar") // bruger hashtag for at vælge et ID
let button = document.querySelector("#knap") // bruger hashtag for at vælge et ID


button.addEventListener("click", generateLines)

function generateLines() {
    // Build the text: five "øller" separated by spaces
    const text = Array(5).fill("øller").join(" ");
    // Put the text into the span with id="svar"
    answer.textContent = text;
}