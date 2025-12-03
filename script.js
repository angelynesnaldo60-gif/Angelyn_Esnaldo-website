document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header h1");
    const image = document.querySelector(".image");
    const container = document.querySelector(".container");

    header.addEventListener("click", () => {
        header.style.color = header.style.color === "blue" ? "black" : "blue";
    });

    image.addEventListener("mouseover", () => {
        image.style.transform = "scale(1.1)";
        image.style.transition = "transform 0.3s ease";
    });

    image.addEventListener("mouseout", () => {
        image.style.transform = "scale(1)";
    });

    const button = document.createElement("button");
    button.textContent = "Change Background";
    container.appendChild(button);


    button.addEventListener("click", () => {
        container.style.backgroundColor =
            container.style.backgroundColor === "lightyellow" ? "white" : "lightyellow";
    });
});
