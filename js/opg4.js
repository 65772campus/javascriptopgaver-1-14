let knap = document.querySelector("#knap") // bruger hashtag for at vælge et ID
let overskrift = document.querySelector("#overskrift") // bruger hashtag for at vælge et ID
let isChanged = false;
let originaloverskrift = overskrift.innerHTML;

knap.addEventListener("click", toggleStyle)

function toggleStyle() {


if (isChanged === false) {
    changeStyle();
    isChanged = true;
} else {
    resetStyle();
    isChanged = false;
}

}



function changeStyle() {
    document.getElementById("overskrift").innerHTML = "En ny overskrift";
}

function resetStyle() {
    overskrift.innerHTML = originaloverskrift;
}