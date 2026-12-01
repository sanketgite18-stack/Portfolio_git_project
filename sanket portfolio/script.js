
// Display a welcome message when the button is clicked

function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my portfolio! Have a great day.";
}

// Highlight the active navigation link
const navLinks = document.querySelectorAll(".navbar ul li a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});
