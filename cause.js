// ======================================
// MUSIC
// ======================================

const bgMusic =
    document.getElementById('bgMusic');

const musicToggle =
    document.getElementById('musicToggle');


function restoreMusicPosition() {

    if (!bgMusic) return;

    const savedTime =
        sessionStorage.getItem(
            'musicTime'
        );


    if (savedTime !== null) {

        const time =
            Number(savedTime);

        if (!Number.isNaN(time)) {

            bgMusic.currentTime =
                time;
        }
    }


    bgMusic.volume = 0.4;
}


async function tryResumeMusic() {

    if (!bgMusic) return;


    const shouldPlay =
        sessionStorage.getItem(
            'musicShouldPlay'
        );


    if (shouldPlay !== 'true') {

        updateMusicButton();

        return;
    }


    try {

        await bgMusic.play();

    } catch (error) {

        // This is expected on some mobile browsers.
        // The Click Here button will start it instead.

        console.log(
            'Browser blocked automatic audio resume.'
        );
    }


    updateMusicButton();
}


function saveMusicPosition() {

    if (!bgMusic) return;


    sessionStorage.setItem(
        'musicTime',
        String(
            bgMusic.currentTime
        )
    );
}


function updateMusicButton() {

    if (
        !musicToggle ||
        !bgMusic
    ) {
        return;
    }


    musicToggle.textContent =
        bgMusic.paused
            ? '🔇'
            : '🎵';
}


async function ensureMusicPlaying() {

    if (!bgMusic) return;


    if (bgMusic.paused) {

        try {

            await bgMusic.play();

            sessionStorage.setItem(
                'musicShouldPlay',
                'true'
            );

        } catch (error) {

            console.log(
                'Music could not start:',
                error
            );
        }
    }


    updateMusicButton();
}


restoreMusicPosition();

tryResumeMusic();


if (bgMusic) {

    bgMusic.addEventListener(
        'play',
        updateMusicButton
    );


    bgMusic.addEventListener(
        'pause',
        updateMusicButton
    );


    bgMusic.addEventListener(
        'timeupdate',
        saveMusicPosition
    );
}


if (
    musicToggle &&
    bgMusic
) {

    musicToggle.addEventListener(
        'click',
        async (event) => {

            event.stopPropagation();


            if (bgMusic.paused) {

                await ensureMusicPlaying();

            } else {

                bgMusic.pause();

                sessionStorage.setItem(
                    'musicShouldPlay',
                    'false'
                );
            }


            updateMusicButton();
        }
    );
}



// ======================================
// REASONS DATABASE
// ======================================

const reasons = [

    {

        text:
            "Who knew that randomly meeting someone on Reddit would give me someone who would become this special to me? 💖",

        emoji:
            "🌟",

        gif:
            "gif1.gif"
    },


    {

        text:
            "You’re such a kind and wonderful person, and I feel lucky to share such a good bond with you. 💖",

        emoji:
            "💗",

        gif:
            "gif2.gif"
    },


    {

        text:
            "Being miles apart isn't always easy, but somehow you still manage to feel closer to me than people who are actually around me. ❤️",

        emoji:
            "💕",

        gif:
            "gif1.gif"
    },


    {

        text:
            "Stay the amazing girl you are, always spreading positivity around. Have the happiest year ahead! 🥳",

        emoji:
            "🌟",

        gif:
            "gif2.gif"
    }
];



// ======================================
// STATE
// ======================================

let currentReasonIndex = 0;

let isTransitioning = false;

let storyMode = false;


const reasonsContainer =
    document.getElementById(
        'reasons-container'
    );

const shuffleButton =
    document.querySelector(
        '.shuffle-button'
    );

const reasonCounter =
    document.querySelector(
        '.reason-counter'
    );



// ======================================
// CREATE REASON CARD
// ======================================

function createReasonCard(reason) {

    const card =
        document.createElement('div');

    card.className =
        'reason-card';


    const text =
        document.createElement('div');

    text.className =
        'reason-text';

    text.innerHTML =
        `${reason.emoji} ${reason.text}`;


    const gifOverlay =
        document.createElement('div');

    gifOverlay.className =
        'gif-overlay';

    gifOverlay.innerHTML =
        `<img src="${reason.gif}" alt="Birthday Memory">`;


    card.appendChild(text);

    card.appendChild(
        gifOverlay
    );


    gsap.from(
        card,
        {

            opacity: 0,

            y: 50,

            duration: 0.5,

            ease:
                'back.out'
        }
    );


    return card;
}



// ======================================
// DISPLAY REASON
// ======================================

function displayNewReason() {

    if (
        isTransitioning ||
        storyMode
    ) {
        return;
    }


    isTransitioning =
        true;


    if (
        currentReasonIndex <
        reasons.length
    ) {

        const reason =
            reasons[
                currentReasonIndex
            ];


        const card =
            createReasonCard(
                reason
            );


        reasonsContainer.appendChild(
            card
        );


        reasonCounter.textContent =
            `Reason ${currentReasonIndex + 1} of ${reasons.length} to love you 💗`;


        currentReasonIndex++;


        createFloatingElement();


        if (
            currentReasonIndex ===
            reasons.length
        ) {

            setTimeout(
                activateStoryMode,
                450
            );
        }


        setTimeout(
            () => {

                isTransitioning =
                    false;

            },
            500
        );
    }
}



// ======================================
// STORY MODE
// ======================================

function activateStoryMode() {

    storyMode = true;


    shuffleButton.textContent =
        'There’s More ✨';


    shuffleButton.classList.add(
        'story-mode'
    );


    gsap.fromTo(
        shuffleButton,

        {
            scale: 1
        },

        {

            scale: 1.08,

            duration: 0.5,

            ease:
                'elastic.out(1, 0.4)',

            onComplete: () => {

                gsap.to(
                    shuffleButton,
                    {

                        scale: 1,

                        duration:
                            0.2
                    }
                );
            }
        }
    );
}



// ======================================
// MAIN BUTTON
// ======================================

shuffleButton.addEventListener(
    'click',
    async () => {

        /*
         This click is a genuine user interaction,
         so it can resume audio if the browser
         blocked autoplay on cause.html.
        */

        await ensureMusicPlaying();


        if (storyMode) {

            saveMusicPosition();


            gsap.to(
                'body',
                {

                    opacity: 0,

                    duration: 1,

                    onComplete:
                        () => {

                            window.location.href =
                                'last.html';
                        }
                }
            );


            return;
        }


        gsap.to(
            shuffleButton,
            {

                scale: 0.9,

                duration: 0.1,

                yoyo: true,

                repeat: 1
            }
        );


        displayNewReason();
    }
);



// ======================================
// FLOATING ELEMENTS
// ======================================

function createFloatingElement() {

    const elements = [

        '🌸',
        '✨',
        '💖',
        '🦋',
        '⭐'
    ];


    const element =
        document.createElement(
            'div'
        );


    element.className =
        'floating';


    element.textContent =
        elements[
            Math.floor(
                Math.random() *
                elements.length
            )
        ];


    element.style.left =
        Math.random() *
        window.innerWidth +
        'px';


    element.style.top =
        Math.random() *
        window.innerHeight +
        'px';


    element.style.fontSize =
        (
            Math.random() *
            20 +
            10
        ) +
        'px';


    document.body.appendChild(
        element
    );


    gsap.to(
        element,
        {

            y: -500,

            duration:
                Math.random() *
                10 +
                10,

            opacity: 0,

            onComplete:
                () =>
                    element.remove()
        }
    );
}


setInterval(
    createFloatingElement,
    2000
);


// Save immediately before leaving page

window.addEventListener(
    'beforeunload',
    saveMusicPosition
);