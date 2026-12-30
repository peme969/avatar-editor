// The item picked for each layer, such as { hat: <div class="item hat"> }
var picked = {};

function updatePrice() {
  var price = 0;
  for (var item of Object.values(picked)) {
    price += parseInt(item.children[3].textContent);
  }
  document.querySelector(".avatar-price").textContent = price;
}

// Cards show a small thumbnail. The avatar uses the full-size image.
function fullImage(item) {
  var img = item.querySelector(".item-img");
  return img.dataset.full || img.getAttribute("src");
}

var loading = new Set();
function setLoading(layer, isLoading) {
  if (isLoading) loading.add(layer);
  else loading.delete(layer);
  document
    .querySelector(".avatar")
    .classList.toggle("loading", loading.size > 0);
}

function pickItem(layer, item) {
  picked[layer] = item;
  updatePrice();
  saveAvatar();

  var layerImg = document.getElementById(layer);
  var full = fullImage(item);
  layerImg.dataset.full = full;
  setLoading(layer, true);

  // Show the thumbnail straight away, then swap in the full image
  layerImg.src = item.querySelector(".item-img").src;
  var image = new Image();
  image.onload = image.onerror = function (e) {
    // Skip this if another item was picked while it was loading
    if (picked[layer] != item) return;
    if (e.type == "load") layerImg.src = full;
    setLoading(layer, false);
  };
  image.src = full;
}

function itemName(item) {
  return item.children[1].textContent.trim();
}

function randomItem(layer) {
  var choices = Array.from(
    document.querySelectorAll(".item." + layer),
  ).filter(
    (item) =>
      item != picked[layer] &&
      !["Random", "None", "Invisible"].includes(itemName(item)),
  );
  return choices[Math.floor(Math.random() * choices.length)];
}

function clickItem(item) {
  var layer = item.classList[1];
  if (itemName(item) == "Random") item = randomItem(layer);
  if (item) pickItem(layer, item);
}

for (var element of document.querySelectorAll(".item")) {
  element.onclick = function (e) {
    clickItem(e.currentTarget);
  };
  // Let people use the cards from the keyboard and with screen readers
  element.tabIndex = 0;
  element.setAttribute("role", "button");
  element.setAttribute(
    "aria-label",
    itemName(element) + ", " + element.children[3].textContent.trim() + " coins",
  );
  element.onkeydown = function (e) {
    if (e.key != "Enter" && e.key != " ") return;
    e.preventDefault();
    clickItem(e.currentTarget);
  };
}

// Remember the avatar so it's still there after a reload.
// Some items share an image, so the name is saved too.
function itemKey(item) {
  return fullImage(item).split("?")[0] + "|" + itemName(item);
}

function saveAvatar() {
  var saved = {};
  for (var layer in picked) saved[layer] = itemKey(picked[layer]);
  try {
    localStorage.setItem("avatar", JSON.stringify(saved));
  } catch (err) {
    // Storage is full or turned off. The editor still works without it.
  }
}

function restoreAvatar() {
  var saved;
  try {
    saved = JSON.parse(localStorage.getItem("avatar")) || {};
  } catch (err) {
    return;
  }
  for (var item of document.querySelectorAll(".item")) {
    var layer = item.classList[1];
    if (!picked[layer] && saved[layer] == itemKey(item)) pickItem(layer, item);
  }
}

// Cards show a filler until their image is ready
for (var img of document.querySelectorAll(".item-img")) {
  if (img.complete && img.naturalWidth) {
    img.classList.add("loaded");
    continue;
  }
  img.onload = img.onerror = function (e) {
    e.currentTarget.classList.add("loaded");
  };
}

function showCategory(button, category) {
  document.querySelector(".inventory-btn.active").classList.remove("active");
  button.classList.add("active");
  for (var item of document.querySelectorAll(".item")) {
    item.style.display = item.classList.contains(category) ? "flex" : "none";
  }
  // Start each category at the top
  document.querySelector(".items").scrollTo({ top: 0, behavior: "instant" });
}

restoreAvatar();
