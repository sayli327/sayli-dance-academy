// Welcome Message
console.log("Welcome to Sayli Dance Academy!");

// Join Now Button
const joinBtn = document.querySelector("button");

joinBtn.addEventListener("click", () => {
    alert("💃 Welcome to Sayli Dance Academy!\n\nThank you for joining us. Let's dance together! 🎉");
});

// Navbar Shadow on Scroll
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 20px rgba(255,102,196,0.4)";
    } else {
        nav.style.boxShadow = "none";
    }
});