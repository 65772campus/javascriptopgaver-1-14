// Løs opgave 3 ved at udfylde denne js-fil med variabler, event-listeners og functions
let knap = document.querySelector("#knap") // bruger hashtag for at vælge et ID
let wrapper = document.querySelector("#wrapper") // bruger hashtag for at vælge et ID

knap.addEventListener("click", changeStyle)

function changeStyle() {
    wrapper.style.backgroundColor = "lightgreen";
    knap.style.backgroundColor = "blue";
    knap.style.color = "white";
    document.getElementById("knap").disabled = true;
 }
