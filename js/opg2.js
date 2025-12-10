// Løs opgave 2 ved at udfylde denne js-fil med variabler, event-listeners og functions
let knap = document.querySelector("#knap") // bruger hashtag for at vælge et ID
let teksten = document.querySelector("#teksten") // bruger hashtag for at vælge et ID


knap.addEventListener("click", changeStyle)


function changeStyle() {
    teksten.style.fontStyle = "italic";
}