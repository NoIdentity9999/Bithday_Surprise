// ======================================
// Typing Effect
// ======================================

const greetingText =
    "You're the most adorable human i ever met! \n Happy Birthday Baby or should i say No_Baby5316 💖";

const greetingElement =
    document.querySelector('.greeting');

let charIndex = 0;

function typeGreeting() {

    if (charIndex < greetingText.length) {

        greetingElement.textContent +=
            greetingText.charAt(charIndex);

        charIndex++;

        setTimeout(typeGreeting, 100);
    }
}


// ======================================
// Floating Elements
// ======================================

const floatingElements = [
    '💖',
    '✨',
    '🌸',
    '💫',
    '💕'
];

function createFloating() {

    const element =
        document.createElement('div');

    element.className = 'floating';

    element.textContent =
        floatingElements[
            Math.floor(
                Math.random() *
                floatingElements.length
            )
        ];

    element.style.left =
        Math.random() * 100 + 'vw';

    element.style.top =
        Math.random() * 100 + 'vh';

    element.style.fontSize =
        (Math.random() * 20 + 20) + 'px';

    document.body.appendChild(element);

    gsap.to(element, {

        y: -500,

        x:
            Math.random() * 100 - 50,

        rotation:
            Math.random() * 360,

        duration:
            Math.random() * 5 + 5,

        opacity: 1,

        ease: "none",

        onComplete: () =>
            element.remove()
    });
}


// ======================================
// Initial Page Animations
// ======================================

window.addEventListener('load', () => {

    gsap.to('h1', {

        opacity: 1,

        duration: 1,

        y: 20,

        ease: "bounce.out"
    });


    gsap.to('.cta-button', {

        opacity: 1,

        duration: 1,

        y: -20,

        ease: "back.out"
    });


    typeGreeting();


    setInterval(
        createFloating,
        1000
    );
});


// ======================================
// Enter Button
// ======================================

const enterButton =
    document.querySelector('.cta-button');

const bgMusic =
    document.getElementById('bgMusic');


enterButton.addEventListener(
    'mouseenter',
    () => {

        // Hover animations only really matter on desktop.

        if (
            window.matchMedia(
                '(hover: hover) and (pointer: fine)'
            ).matches
        ) {

            gsap.to(
                enterButton,
                {
                    scale: 1.1,
                    duration: 0.3
                }
            );
        }
    }
);


enterButton.addEventListener(
    'mouseleave',
    () => {

        gsap.to(
            enterButton,
            {
                scale: 1,
                duration: 0.3
            }
        );
    }
);


enterButton.addEventListener(
    'click',
    async () => {

        // Prevent accidental double taps.
        enterButton.disabled = true;


        if (bgMusic) {

            bgMusic.volume = 0.4;

            try {

                await bgMusic.play();

                sessionStorage.setItem(
                    'musicShouldPlay',
                    'true'
                );

            } catch (error) {

                console.log(
                    "Music couldn't start:",
                    error
                );
            }
        }


        gsap.to(
            'body',
            {

                opacity: 0,

                duration: 1.2,

                onComplete: () => {

                    if (bgMusic) {

                        sessionStorage.setItem(
                            'musicTime',
                            String(
                                bgMusic.currentTime
                            )
                        );
                    }

                    window.location.href =
                        'cause.html';
                }
            }
        );
    }
);