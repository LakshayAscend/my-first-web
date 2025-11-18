const c = document.getElementById("carousel");

document.getElementById("rightBtn").onclick = () => {
    c.scrollBy({ left: 300, behavior: "smooth" });
};

document.getElementById("leftBtn").onclick = () => {
    c.scrollBy({ left: -300, behavior: "smooth" });
};
