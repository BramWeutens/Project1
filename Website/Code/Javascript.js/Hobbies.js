
const container = document.querySelector(".flex-container");
const hobbies = document.querySelectorAll(".flex-box");

const description = document.querySelector("#hobby-description");
const descriptionTitle = document.querySelector("#description-title");
const descriptionText = document.querySelector("#description-text");
const backButton = document.querySelector("#back-button");



function animateLayout(changeLayout) {

    const firstPositions = Array.from(hobbies).map(function(hobby) {
        return hobby.getBoundingClientRect();
    });

    changeLayout();

    const lastPositions = Array.from(hobbies).map(function(hobby) {
        return hobby.getBoundingClientRect();
    });

    hobbies.forEach(function(hobby, index) {

        const first = firstPositions[index];
        const last = lastPositions[index];

        const deltaX = first.left - last.left;
        const deltaY = first.top - last.top;

        const scaleX = first.width / last.width;
        const scaleY = first.height / last.height;

        hobby.animate(
            [
                {
                    transform: `translate(${deltaX}px, ${deltaY}px)
                                scale(${scaleX}, ${scaleY})`
                },
                {
                    transform: "translate(0, 0) scale(1, 1)"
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
        });

    });

});
