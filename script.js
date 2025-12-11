const monitorizareSection = document.getElementById("monitorizare-resurse");
const imaginiMonitorizare = document.querySelectorAll("#imagini-monitorizare img");

if (monitorizareSection && imaginiMonitorizare.length > 0) {
    let currentIndex = 0;
    let slideshowInterval;
    const transitionTime = 3000;

    function hideAllImages() {
        imaginiMonitorizare.forEach(img => img.style.display = 'none');
    }

    function showCurrentImage() {
        hideAllImages();
        imaginiMonitorizare[currentIndex].style.display = 'block';
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % imaginiMonitorizare.length;
        showCurrentImage();
    }

    function startSlideshow() {
        if (!slideshowInterval) {
            showCurrentImage();
            slideshowInterval = setInterval(nextSlide, transitionTime);
        }
    }

    // Setăm evenimentul pe dublu click
    monitorizareSection.addEventListener('dblclick', startSlideshow);

    // Inițial afișăm doar prima imagine
    hideAllImages();
    imaginiMonitorizare[0].style.display = 'block';
}
