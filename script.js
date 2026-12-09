    const homeLink = document.getElementById("home-link");
    const secretText = document.getElementById("secret-text");
    const rotatingIllustration = document.querySelector(".rotating-illustration");

    let clicks = 0;

    const messages = [
        "You're already home.",
        "You're already home.",
        "You're already home.",
        "...",
        "Home is so far away",
        "You left a long time ago."
    ];

    homeLink.addEventListener("click", function(event) {
        event.preventDefault();

        clicks++;

        // Nothing happens for the first 4 clicks
        if (clicks < 5) {
            return;
        }

        // Start displaying/changing the text from the 5th click
        const messageIndex = (clicks - 5) % messages.length;

        secretText.textContent = messages[messageIndex];
    });

    if (rotatingIllustration) {
        let currentRotation = 0;

        const updateRotation = (delta) => {
            currentRotation += delta * 0.18;
            const loopedRotation = ((currentRotation % 360) + 360) % 360;
            rotatingIllustration.style.transform = `translate(-50%, -50%) rotate(${loopedRotation}deg)`;
        };

        window.addEventListener("wheel", function(event) {
            event.preventDefault();
            updateRotation(event.deltaY);
        }, { passive: false });
    }