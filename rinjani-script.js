// Menu for phones
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});

// Contact form: opens WhatsApp with the message ready to send.
// The WhatsApp number is in index.html: data-wa="..." on the form.
const form = document.querySelector("#trek-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [
      "Hello Rinjani Nature,",
      "My name is " + data.get("name"),
      "Trek: " + data.get("trek"),
      "Option: " + data.get("option"),
      "Start date: " + (data.get("date") || "not decided yet"),
      "People: " + data.get("people"),
    ];

    if (data.get("message").trim()) {
      lines.push(data.get("message").trim());
    }

    window.location.href =
      "https://wa.me/" +
      form.dataset.wa +
      "?text=" +
      encodeURIComponent(lines.join("\n"));
  });
}

// Arrows for the review cards
const reviews = document.querySelector(".reviews");

document.querySelectorAll(".slide-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const card = reviews.querySelector("li");
    const step = card.offsetWidth + 14;
    reviews.scrollBy({
      left: step * Number(button.dataset.slide),
      behavior: "smooth",
    });
  });
});
