
function submitList() {
let img = document.getElementById("img-link").value.trim();
let productName = document.getElementById("name").value.trim();
let productPrice = document.getElementById("price").value.trim();
let cetagourios = document.getElementById("productCategory").value;
let productContainer = document.getElementById("prouduct-container");
    if (!img || !productName || !productPrice ) {
    alert("please fill all fields");
}else{
    const users = localStorage.getItem("users") || [];
  let storageData = users.length > 0 ? JSON.parse(users) : [];
  const myData = { img, productName, productPrice, cetagourios};
  storageData.push(myData);
  const productData = localStorage.setItem("users", JSON.stringify(storageData));
  alert("Product Add Successfull!");
  let card = document.createElement("div");
  card.classList.add("card");
  let productImg = document.createElement("img");
  productImg.innerHTML = img.value;
  let name = document.createElement("p");
  name.textContent = productName.value;
  let price = document.createElement("p");
  price.textContent = productPrice.value;
  let btnContainer = document.createElement("div");
  btnContainer.classList.add("buton-section");
  let editbtn = document.createElement("button");
  editbtn.classList.add("btn");
  editbtn.textContent = "Edit";
  let removeBtn = document.createElement("button");
  removeBtn.classList.add("btn")
  removeBtn.textContent = "Remove";
  productContainer.append(card);
  card.appendChild(productImg);
  card.appendChild(name);
  card.appendChild(price);
  card.append(btnContainer);
  btnContainer.append(editbtn);
  btnContainer.append(removeBtn);
  }
}

// function saveData() {
//     const getData = JSON.parse(localStorage.getItem("users"));
//     const imgData = getData.find((element) => element.img === img);
// }