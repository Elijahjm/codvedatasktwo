document.addEventListener('DOMContentLoaded', () => {
    const background = document.querySelector('.animation-background');
    const numberOfBubbles = 15; // You can adjust this number

    for (let i = 0; i < numberOfBubbles; i++) {
        const bubble = document.createElement('li');
        bubble.className = 'bubble';

        // Set a random size (30px to 100px)
        const size = Math.random() * 70 + 30;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;

        // Set a random horizontal position (0% to 100% across the screen)
        bubble.style.left = `${Math.random() * 100}%`;

        // Set a random animation duration (15s to 30s)
        const duration = Math.random() * 15 + 15;
        bubble.style.animationDuration = `${duration}s`;

        // Set a random animation delay (to make them appear staggered)
        bubble.style.animationDelay = `${Math.random() * -duration}s`; 

        // Apply a slight opacity variation
        bubble.style.opacity = Math.random() * 0.5 + 0.5;


        background.appendChild(bubble);
    }
});