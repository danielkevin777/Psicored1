const input = document.getElementById("search");
const cards = document.querySelectorAll(".card");

input.addEventListener("keyup", () => {
    const query = input.value.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const text = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(query) || text.includes(query)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
