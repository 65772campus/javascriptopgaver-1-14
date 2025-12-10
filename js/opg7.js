let button = document.querySelector("#knap") // bruger hashtag for at vælge et ID
let date = document.querySelector("#dato") // bruger hashtag for at vælge et ID

button.addEventListener("click", generateDates)



function generateDates() {
  const day = new Date().getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  if (day >= 1 && day <= 3) {
    date.textContent = "arbejdsdag";
  } else if (day === 4) {
    date.textContent = "almost weekend";
  } else {
    date.textContent = "weekend";
  }
}