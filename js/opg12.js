let button = document.querySelector("#knap");
let alleDiv = document.querySelector("#alle");
let first = document.querySelector("#foerste");


// When the button is clicked, run the function generateOutputArray
button.addEventListener("click", generateOutputArray);



// This function runs when the button is clicked
function generateOutputArray() {
  // Put the first item from the inventar array into the first paragraph
  first.textContent = inventar[0];
  
  // Start building a list of all items
  let listHTML = "<ul>"; // Begin an unordered list
  
  // Go through each item in the inventar array one by one
  for (let i = 0; i < inventar.length; i++) {
    // Add each item as a list item
    listHTML = listHTML + "<li>" + inventar[i] + "</li>";
  }
  
  // Finish the list
  listHTML = listHTML + "</ul>";
  
  // Put the complete list into the alle div
  alleDiv.innerHTML = listHTML;
}
