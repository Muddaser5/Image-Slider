let currentSlide=0;
const slides = document.querySelectorAll(".slide");

function showSlide(index){
    slides.forEach(slide=> slide.classList.add("hidden"));
    slides[index].classList.remove("hidden");
    
}

function nextSlide(){
    currentSlide= (currentSlide + 1 )% slides.length;
    showSlide(currentSlide);

}function prevSlide(){
    currentSlide = (currentSlide - 1 + slides.length)% slides.length;
    showSlide(currentSlide);

}

