document.addEventListener('DOMContentLoaded', function() {

    const audioOverlay = document.getElementById('audio-overlay');
    const music = document.getElementById('background-music');
    const florContent = document.querySelector('.flor-content');

    let audioUnlocked = false;

    function unlockAudio() {
        if (audioUnlocked) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (AudioContext) {
            const audioContext = new AudioContext();

            const gainNode = audioContext.createGain();
            gainNode.gain.value = 0;

            const oscillator = audioContext.createOscillator();
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.start();
            oscillator.stop(0.01);

            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
        }

        const silentAudio = new Audio();

        silentAudio.src =
        "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

        silentAudio.volume = 0;

        silentAudio.play().then(() => {
            silentAudio.pause();
            silentAudio.currentTime = 0;
            audioUnlocked = true;
            console.log("Audio desbloqueado");
        }).catch(e => {
            console.log("No se pudo desbloquear el audio:", e);
        });
    }

    unlockAudio();

    audioOverlay.addEventListener('mouseover', unlockAudio);
    audioOverlay.addEventListener('touchstart', unlockAudio);

    function startExperience() {

        audioOverlay.style.opacity = '0';
        audioOverlay.style.transition = 'opacity 1s ease';

        setTimeout(() => {

            music.volume = 0.7;
            music.currentTime = 0;

            const playPromise = music.play();

            if (playPromise !== undefined) {

                playPromise.then(() => {
                    completarTransicion();
                }).catch(() => {
                    intentarReproducirMusica();
                });

            } else {
                completarTransicion();
            }

        }, 300);
    }

    function intentarReproducirMusica() {

        music.pause();
        music.currentTime = 0;

        setTimeout(() => {

            music.volume = 0.3;

            const playPromise = music.play();

            if (playPromise !== undefined) {

                playPromise.then(() => {

                    setTimeout(() => {
                        music.volume = 0.7;
                    }, 500);

                    completarTransicion();

                }).catch(() => {
                    completarTransicion();
                });

            } else {
                completarTransicion();
            }

        }, 100);
    }

    function completarTransicion() {

        setTimeout(() => {

            audioOverlay.style.display = 'none';

            florContent.style.display = 'flex';

            iniciarFlor();

        }, 700);
    }

    audioOverlay.addEventListener('click', startExperience);

    document.addEventListener('keydown', function(event) {

        if (event.key === 'Enter' || event.key === ' ') {

            event.preventDefault();

            startExperience();
        }
    });
        const particleContainer = document.querySelector('.background-particles');
    const numberOfParticles = 80;

    for (let i = 0; i < numberOfParticles; i++) {

        const particle = document.createElement('div');

        particle.classList.add('particle');

        particle.style.left = Math.random() * 100 + 'vw';

        const duration = Math.random() * 10 + 5;
        particle.style.animationDuration = duration + 's';

        particle.style.animationDelay =
            (Math.random() * 5) + 's';

        const size = Math.random() * 3 + 2;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        particle.style.opacity =
            Math.random() * 0.5 + 0.3;

        particleContainer.appendChild(particle);
    }

    console.log("Página cargada. Lista para iniciar.");

    function iniciarFlor() {

        const particlesContainer =
            document.getElementById('particles-container');

        const petalFallContainer =
            document.getElementById('rose-petals-fall-container');

        const roseElement =
            document.querySelector('.rose');

        const isMobile =
            window.innerWidth <= 600;

        const particleCount =
            isMobile ? 20 : 40;

        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement('div');

            particle.classList.add('particle-flor');

            const size = isMobile
                ? Math.random() * 60 + 20
                : Math.random() * 150 + 50;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            particle.style.left =
                Math.random() * 100 + 'vw';

            const duration =
                Math.random() * 8 + 5;

            const delay =
                Math.random() * -10;

            particle.style.animation =
                `move-particles ${duration}s linear ${delay}s infinite`;

            particlesContainer.appendChild(particle);
        }

        let petalFallDirection = 0;

        function createFallingRosePetal() {

            if (!roseElement) return;

            const petal =
                document.createElement('div');

            petal.classList.add('falling-rose-petal');

            if (petalFallDirection % 2 === 0) {
                petal.classList.add('fall-left');
            } else {
                petal.classList.add('fall-right');
            }

            petalFallDirection++;

            const rect =
                roseElement.getBoundingClientRect();

            const startX =
                rect.left + rect.width / 2;

            const startY =
                rect.top + 80;

            petal.style.left = `${startX}px`;
            petal.style.top = `${startY}px`;

            petalFallContainer.appendChild(petal);

            petal.addEventListener('animationend', () => {
                petal.remove();
            });
        }

        setTimeout(() => {

            setInterval(
                createFallingRosePetal,
                4500
            );

        }, 4000);

        console.log(
            "Animación de la flor iniciada"
        );
    }

});
        