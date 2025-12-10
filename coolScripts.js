
//  Toggle between visible and invisible hamburger menu when its icon is clicked (=== used for strict equality)

function hamburgerSpread() {
    var ham = document.getElementById("pageLinks");


    if (ham.style.display === "block") {
        ham.style.display = "none";
    } else {
        ham.style.display = "block";
    }
}
