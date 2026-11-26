const slider = document.getElementById("animalSlider");

let tl = gsap.timeline();

tl.to();
tl.to();
tl.to();
tl.to();

slider.addEventListener("input", function() 
{
    document.getElementById("slideVal").textContent = slider.value;

})