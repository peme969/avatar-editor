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

for (var element of document.querySelectorAll(".item")) {
  element.onclick = function (e) {
    var item = e.currentTarget;
    var layer = item.classList[1];
    if (item.children[1].textContent == "Random") {
      var choices = Array.from(document.querySelectorAll(".item." + layer));
      choices.splice(choices.indexOf(item), 1);
      item = choices[Math.floor(Math.random() * choices.length)];
    }
    pickItem(layer, item);
  };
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

function switchToBackground(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("background")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToEyes(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("eyes")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToNoseMouth(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("nose-mouth")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToFace(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("face")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToHair(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("hair")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToHat(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("hat")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToNeck(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("neck")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToBody(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("body")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}

function switchToClothing(event) {
  document.querySelector(".active").classList.remove("active");
  event.classList.add("active");
  var elements = document.querySelectorAll(".item");
  for (var element of elements) {
    if (element.classList.contains("clothing")) {
      element.style.display = "flex";
      continue;
    }
    element.style.display = "none";
  }
}
