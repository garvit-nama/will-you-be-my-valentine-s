document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const landingScreen = document.getElementById('landing');
    const successScreen = document.getElementById('success');
    const messageContainer = document.getElementById('message-container');
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const body = document.body;

    let yesScale = 1;
    let noBtnMoved = false;
    let isPlaying = false;

    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerText = "🎵";
            isPlaying = false;
        } else {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicBtn.innerText = "🔇";
            }).catch(e => console.log("Audio play failed:", e));
        }
    }

    // Attempt autoplay
    bgMusic.play().then(() => {
        isPlaying = true;
        musicBtn.innerText = "🔇";
    }).catch(() => {
        console.log("Autoplay blocked. Waiting for interaction.");
        // Fallback: Play on first interaction
        const startAudio = () => {
            bgMusic.play();
            isPlaying = true;
            musicBtn.innerText = "🔇";
            document.removeEventListener('click', startAudio);
            document.removeEventListener('touchstart', startAudio);
        };
        document.addEventListener('click', startAudio);
        document.addEventListener('touchstart', startAudio);
    });

    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent ensuring trigger from bubbling if we clicked the toggle specifically
        toggleMusic();
    });

    // Teasing messages
    const messages = [
        "Are you sure? 🥺",
        "Nice try 😏",
        "Don't do this...",
        "I'm gonna cry...",
        "You're breaking my heart 💔",
        "Just click YES already!",
        "Error: 'NO' is not available",
        "Pretty please? 🎀"
    ];

    // --- Interaction Logic ---

    // Move "NO" button
    function moveNoButton() {
        // First time moving: switch to fixed/absolute to allow free range
        if (!noBtnMoved) {
            noBtn.style.position = "fixed";
            noBtnMoved = true;
        }

        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;

        // Enhance "YES" button
        growYesButton();

        // Show teasing message
        spawnMessage(randomX, randomY);
    }

    // "NO" button triggers (Hover for desktop, Click/Touch for fallback)
    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent actual click if possible
        moveNoButton();
    });
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent touch firing click immediately
        moveNoButton();
    });

    // Grow "YES" button
    function growYesButton() {
        yesScale += 0.2; // Increment scale
        yesBtn.style.transform = `scale(${yesScale})`;

        // Optional: Make it pulse if it gets really big
        if (yesScale > 2) {
            yesBtn.style.animation = "pulse 1s infinite alternate";
        }
    }

    // Click "YES"
    yesBtn.addEventListener('click', () => {
        createHeartBurst();

        // Transition screens
        landingScreen.classList.add('hidden');
        landingScreen.classList.remove('active');

        successScreen.classList.remove('hidden');
        successScreen.classList.add('active');

        // Confetti / extra hearts
        setInterval(createFloatingHeart, 300);
    });

    // --- Floating Messages ---
    function spawnMessage(x, y) {
        const msg = document.createElement('div');
        msg.classList.add('floating-msg');
        msg.innerText = messages[Math.floor(Math.random() * messages.length)];

        // Position near the button's NEW location (passed in or read from DOM)
        // Actually, let's position it near where the user TRIED to interact or just near the button
        // Since the button jumps, spawning it at the OLD position might be better visually to show "you missed"
        // But passing x/y of new destination works too. Let's spawn random around screen center for visibility or near the mouse.
        // Simplest: Random spot near the button's prior location is hard to track without state.
        // Let's just center it relative to viewport for clarity or randomized.

        const randomLeft = Math.random() * (window.innerWidth - 100);
        const randomTop = Math.random() * (window.innerHeight - 50);

        msg.style.left = `${randomLeft}px`;
        msg.style.top = `${randomTop}px`;

        body.appendChild(msg);

        setTimeout(() => {
            msg.remove();
        }, 1500);
    }

    // --- Background Effects ---
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = ['❤️', '💖', '💕', '💘', '💝'][Math.floor(Math.random() * 5)];

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s fall
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';

        document.getElementById('heart-bg').appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    // Start background hearts
    setInterval(createFloatingHeart, 500);

    // Heart Burst Animation for "YES"
    function createHeartBurst() {
        for (let i = 0; i < 30; i++) {
            setTimeout(createFloatingHeart, i * 50);
        }
    }
});
