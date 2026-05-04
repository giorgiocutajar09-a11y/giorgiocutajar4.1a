function showInfo(text) {
    alert(text);
}
function addToCart() {
    alert("Product added to cart");
}

function showInfo(text) {
    alert(text);
}

window.onload = function () {

    const images = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");

    images.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "block";
            lightboxImg.src = img.src;
        });
    });

    closeBtn.onclick = () => {
        lightbox.style.display = "none";
    };

    lightbox.onclick = (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    };
};