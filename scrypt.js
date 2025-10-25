document.addEventListener('DOMContentLoaded', () =>{
    const track = document.querySelector('.div-obshii-main3');
    const elements = track.children;    
    const moveSpeed = 3.5;
    let currentX = 0;
    if(elements.length === 0) return;
    const firstBlockStyle = window.getComputedStyle(elements[0]);
    const blockWidth = elements[0].offsetWidth +
                        parseFloat(firstBlockStyle.marginRight);
    track.style.transition = 'transform 0.0s linear';
    function animateScroll(){
        currentX -= moveSpeed;
        track.style.transform=`translateX(${currentX}px)`;
        if(Math.abs(currentX) >= blockWidth){
             track.style.transition = 'transform 0.0s';
            track.appendChild(elements[0]);
            currentX += blockWidth;
            track.style.transform = `translateX(${currentX}px)`;
            track.style.transition = 'none';
        }
        requestAnimationFrame(animateScroll);
    }
    animateScroll();
});