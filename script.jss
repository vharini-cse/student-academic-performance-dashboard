// Student Academic Performance Dashboard
// Frontend-only JavaScript functionality


// ==============================
// NAVIGATION
// ==============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });

});


// ==============================
// SEMESTER SELECTOR
// ==============================

const semesterSelect = document.getElementById("semesterSelect");

semesterSelect.addEventListener("change", function () {

    if (this.value === "previous") {

        alert(
            "Previous Semester\n\n" +
            "Web Technology: 88%\n" +
            "Operating Systems: 82%\n" +
            "Database Management: 79%\n" +
            "Computer Networks: 74%"
        );

    } else {

        alert(
            "Showing current semester performance."
        );

    }

});


// ==============================
// PROFILE CARD INTERACTION
// ==============================

const profileCard = document.querySelector(".profile-card");

profileCard.addEventListener("click", function () {

    alert(
        "Student Profile\n\n" +
        "Name: V. Harini\n" +
        "Department: Computer Science and Engineering\n" +
        "Semester: IV\n" +
        "Section: A\n" +
        "Status: Active Student"
    );

});


// ==============================
// PAGE LOAD MESSAGE
// ==============================

window.addEventListener("load", function () {

    console.log(
        "Student Academic Performance Dashboard loaded successfully."
    );

});