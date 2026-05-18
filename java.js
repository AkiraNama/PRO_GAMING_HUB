function update(previewPic) {
    console.log("Image update active");
    console.log("Description: " + previewPic.alt);
    console.log("Source: " + previewPic.src);

    var displayDiv = document.getElementById("image");
    displayDiv.innerText = previewPic.alt;
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    var displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerText = "Hover over or TAB focus an image below to display here.";
}

function initGallery() {
    console.log("Page loaded. Initializing tabfocus attributes.");
    var images = document.querySelectorAll(".preview");
    
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}

window.onload = initGallery;