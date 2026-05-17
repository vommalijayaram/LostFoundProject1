// script.js

let items = JSON.parse(localStorage.getItem("items")) || [];

function saveItems() {
  localStorage.setItem("items", JSON.stringify(items));
}

function updateStats() {
  document.getElementById("totalItems").innerText = items.length;

  let lost = items.filter(item => item.type === "Lost").length;
  let found = items.filter(item => item.type === "Found").length;

  document.getElementById("lostCount").innerText = lost;
  document.getElementById("foundCount").innerText = found;
}

function displayItems(filteredItems = items) {

  const container = document.getElementById("itemsContainer");
  container.innerHTML = "";

  if(filteredItems.length === 0){
    container.innerHTML = "<p>No items found.</p>";
    return;
  }

  filteredItems.reverse().forEach((item, index) => {

    const card = document.createElement("div");
    card.className = "item-card";

    card.innerHTML = `
      <span class="badge ${item.type.toLowerCase()}">${item.type}</span>

      <h3>${item.name}</h3>

      <p><strong>📍 Location:</strong> ${item.location}</p>

      <p><strong>📞 Contact:</strong> ${item.contact}</p>

      <p><strong>📝 Description:</strong> ${item.description}</p>

      <button onclick="deleteItem(${index})">Delete</button>
    `;

    container.appendChild(card);
  });

  updateStats();
}

function addItem() {

  const name = document.getElementById("itemName").value.trim();
  const type = document.getElementById("itemType").value;
  const location = document.getElementById("location").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const description = document.getElementById("description").value.trim();

  if(!name || !location || !contact || !description){
    alert("Please fill all fields");
    return;
  }

  const newItem = {
    name,
    type,
    location,
    contact,
    description
  };

  items.push(newItem);

  saveItems();
  displayItems();

  document.getElementById("itemName").value = "";
  document.getElementById("location").value = "";
  document.getElementById("contact").value = "";
  document.getElementById("description").value = "";
}

function deleteItem(index){

  items.splice(index,1);

  saveItems();
  displayItems();
}

function searchItems(){

  const search = document.getElementById("searchBox").value.toLowerCase();

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(search) ||
    item.location.toLowerCase().includes(search)
  );

  displayItems(filtered);
}

displayItems();