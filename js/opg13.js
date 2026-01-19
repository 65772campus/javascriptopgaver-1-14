let button = document.querySelector("#knap"); // bruger hashtag for at vælge et ID
let allDiv = document.querySelector("#alle");
let first = document.querySelector("#foerste");


button.addEventListener("click", generateOutputArray);

function generateOutputArray() {
first.textContent = ekkoShortlist[0];

let listHTML = "<ul>";

for (let i = 0; i < ekkoShortlist.length; i++) {
  listHTML = listHTML + "<li>" + ekkoShortlist[i].titel + " - " + ekkoShortlist[i].instruktor + " - " + ekkoShortlist[i].shortlist + "</li>";
}

listHTML = listHTML + "</ul>";

allDiv.innerHTML = listHTML;

}