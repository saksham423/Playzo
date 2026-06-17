const buttons = document.querySelectorAll(".btn, .card-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Welcome to GameHub!");
    });
});