let button = document.querySelector("#knap"); // bruger hashtag for at vælge et ID
let allDiv = document.querySelector("#alle");
let first = document.querySelector("#foerste");


button.addEventListener("click", generateOutputArray);

function generateOutputArray() {
  // Put the first object's values into the first paragraph
  first.textContent = ekkoShortlist[0].titel + " - " + ekkoShortlist[0].instruktor + " - " + ekkoShortlist[0].shortlist;

  let listHTML = "<ul>";

  for (let i = 0; i < ekkoShortlist.length; i++) {
    listHTML = listHTML + "<li>" + ekkoShortlist[i].titel + " - " + ekkoShortlist[i].instruktor + "</li>";
  }

  listHTML = listHTML + "</ul>";

  allDiv.innerHTML = listHTML;

}