// part 1 
let app1 = document.querySelector("#app1"); 

app.insertAdjacentHTML("beforebegin", "<h2> Before Ul List </h2>")
app.insertAdjacentHTML("afterbegin", "<li>Home Page </li>")
app.insertAdjacentHTML("beforeend", "<li>Signup Now </li>")
app.insertAdjacentHTML("afterend", "<h2>After Ul List </h2>")


// part 2 replace node 
let menu1 =  document.querySelector("#menu1");

let h1 =  document.createElement("h1");
h1.textContent = "Home"

menu.replaceChild(h1, menu.firstElementChild)


// part 3  clone node

let menu2 = document.querySelector("#menu2"); 

let cloneMenu = menu2.cloneNode(true); 
cloneMenu.id = "small-Menu"
document.body.appendChild(cloneMenu)


let menu3 = document.querySelector("#menu3"); 

menu3.removeChild(menu.lastElementChild)



// part 4 insert before and after 

function insertAfter(newNode, existingNode) {
    existingNode.parentNode.insertBefore(newNode, existingNode.nextSibling);
}

let app =  document.querySelector("#menu");

let li = document.createElement("li"); 
li.textContent = "Home"; 

insertAfter(li, app.lastElementChild)

