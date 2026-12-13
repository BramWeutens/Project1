
const container = document.querySelector(".flex-container");
const hobbies = document.querySelectorAll(".flex-box");

const description = document.querySelector("#hobby-description");
const descriptionTitle = document.querySelector("#description-title");
const descriptionText = document.querySelector("#description-text");
const backButton = document.querySelector("#back-button");




function animateLayout(changeLayout) {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Cancel previous animations
    hobbies.forEach(function(hobby) {
        hobby.getAnimations().forEach(function(animation) {
            animation.cancel();
        });
    });

    // FIRST: Measure original positions
    const firstPositions = Array.from(hobbies).map(function(hobby) {
        return hobby.getBoundingClientRect();
    });

    // LAST: Apply the new layout
    changeLayout();

    // Skip animations when reduced motion is preferred
    if (reducedMotion) {
        return;
    }

    // Measure new positions
    const lastPositions = Array.from(hobbies).map(function(hobby) {
        return hobby.getBoundingClientRect();
    });

    // INVERT + PLAY
    hobbies.forEach(function(hobby, index) {

        const first = firstPositions[index];
        const last = lastPositions[index];

        const deltaX = first.left - last.left;
        const deltaY = first.top - last.top;

        if (deltaX === 0 && deltaY === 0) {
            return;
        }

        hobby.animate(
            [
                {
                    transform: `translate(${deltaX}px, ${deltaY}px)`
                },
                {
                    transform: "translate(0, 0)"
                }
            ],
            {
                duration: 650,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)"
            }
        );

    });

}




hobbies.forEach(function(hobby) {

    const button = hobby.querySelector(".hobby-button");

    button.addEventListener("click", function() {

        
animateLayout(function() {

    container.classList.add("active");

    hobbies.forEach(function(item) {
        item.classList.remove("selected");
    });

    hobby.classList.add("selected");

});


        // Get the hobby title and paragraph
        const title = hobby.querySelector(".hobby-title").textContent;
        const text = hobby.querySelector(".flex-text").textContent;

        // Put the content inside our description section
        descriptionTitle.textContent = title;
        descriptionText.textContent = text;

        // Reveal the description section
        description.hidden = false;

    });

});

// Return to the original gallery

backButton.addEventListener("click", function() {

    // Hide the description before measuring positions
    description.hidden = true;

    animateLayout(function() {

        container.classList.remove("active");

        hobbies.forEach(function(hobby) {

            hobby.classList.remove("selected");

                const button = hobby.querySelector(".hobby-button");
                button.setAttribute("aria-expanded", "false");

        });

    });

});
