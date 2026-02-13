window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

function reveal() {
    const elements = document.querySelectorAll(".reveal");

    elements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const visible = 120;

        if (elementTop < windowHeight - visible) {
            el.classList.add("active");
        }
    });
}

function openVideo(videoSrc) {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("projectVideo");

    video.src = videoSrc;
    modal.style.display = "flex";
}

function closeVideo() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("projectVideo");

    video.pause();
    video.src = "";
    modal.style.display = "none";
}
