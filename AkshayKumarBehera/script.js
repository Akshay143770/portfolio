// Typing animation
var typed = new Typed(".auto-type", {
    strings: ["Full Stack Developer", "AWS Learner", "Blockchain Enthusiast"],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
});

// Scroll reveal animation
window.addEventListener("scroll", function(){
    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach(function(reveal){
        let windowHeight = window.innerHeight;
        let elementTop = reveal.getBoundingClientRect().top;
        let visible = 100;

        if(elementTop < windowHeight - visible){
            reveal.classList.add("active");
        }
    });
});