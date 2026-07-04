const words = [
    "Front-End Developer",
    "Web Designer",
    "Python Learner",
    "GIS Enthusiast",
    "Freelancer"
];

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((item) => {

    item.querySelector(".faq-question").addEventListener("click", () => {

        item.classList.toggle("active");

    });

});