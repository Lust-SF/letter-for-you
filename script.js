// Función para crear confeti
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#ff6b6b', '#ffd93d'];
    
    for (let i = 0; i < 50; i++) {
        const confettiPiece = document.createElement('div');
        confettiPiece.classList.add('confetti-piece');
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        confettiPiece.style.background = randomColor;
        
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2 + Math.random() * 1;
        
        confettiPiece.style.left = randomLeft + '%';
        confettiPiece.style.animationDelay = randomDelay + 's';
        confettiPiece.style.animationDuration = randomDuration + 's';
        
        confettiContainer.appendChild(confettiPiece);
        
        // Remover el elemento después de la animación
        setTimeout(() => {
            confettiPiece.remove();
        }, (randomDelay + randomDuration) * 1000);
    }
}

// Función principal de celebración
function showCelebration() {
    // Crear confeti varias veces
    createConfetti();
    
    // Crear confeti adicional después de un pequeño delay
    setTimeout(() => {
        createConfetti();
    }, 300);
    
    // Mostrar una alerta de celebración personalizada
    const messages = [
        '¡Tu aprecio es infinito! 💕',
        '¡Eres verdaderamente especial! ✨',
        '¡Gracias por ser tú! 🌟',
        '¡Tu valor no tiene límites! 💫',
        '¡Te aprecio más cada día! 💝'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Crear un elemento flotante con el mensaje
    const floatingMessage = document.createElement('div');
    floatingMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: 700;
        z-index: 1000;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: popIn 0.5s ease-out;
        text-align: center;
    `;
    
    floatingMessage.textContent = randomMessage;
    document.body.appendChild(floatingMessage);
    
    // Crear keyframe para la animación popIn
    if (!document.querySelector('style[data-floating]')) {
        const style = document.createElement('style');
        style.setAttribute('data-floating', 'true');
        style.innerHTML = `
            @keyframes popIn {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                100% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
            
            @keyframes popOut {
                0% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remover el mensaje después de 3 segundos con animación de salida
    setTimeout(() => {
        floatingMessage.style.animation = 'popOut 0.5s ease-out';
        setTimeout(() => {
            floatingMessage.remove();
        }, 500);
    }, 3000);
    
    // Vibraciones en el dispositivo si está disponible
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 200]);
    }
}

// Agregar event listeners para más interactividad
document.addEventListener('DOMContentLoaded', () => {
    const smileCounter = {
        days: document.getElementById('smile-days'),
        hours: document.getElementById('smile-hours'),
        minutes: document.getElementById('smile-minutes'),
        seconds: document.getElementById('smile-seconds')
    };

    if (smileCounter.days && smileCounter.hours && smileCounter.minutes && smileCounter.seconds) {
        const startTime = Date.parse('2026-11-21T21:30:00-05:00');

        const updateSmileCounter = () => {
            const elapsedSeconds = Math.max(0, Math.floor((Date.now() - startTime) / 1000));
            const days = Math.floor(elapsedSeconds / 86400);
            const hours = Math.floor((elapsedSeconds % 86400) / 3600);
            const minutes = Math.floor((elapsedSeconds % 3600) / 60);
            const seconds = elapsedSeconds % 60;

            smileCounter.days.textContent = String(days);
            smileCounter.hours.textContent = String(hours).padStart(2, '0');
            smileCounter.minutes.textContent = String(minutes).padStart(2, '0');
            smileCounter.seconds.textContent = String(seconds).padStart(2, '0');
        };

        updateSmileCounter();
        window.setInterval(updateSmileCounter, 1000);
    }

    const introOverlay = document.getElementById('intro-overlay');
    const introButtons = document.querySelectorAll('.welcome-button');
    const rain = document.querySelector('.rain');

    if (introOverlay && rain) {
        for (let i = 0; i < 75; i++) {
            const drop = document.createElement('span');
            drop.className = 'rain-drop';
            drop.style.left = `${Math.random() * 110}%`;
            drop.style.animationDuration = `${0.65 + Math.random() * 0.8}s`;
            drop.style.animationDelay = `${Math.random() * -2}s`;
            rain.appendChild(drop);
        }
    }

    if (introOverlay && introButtons.length) {
        document.body.classList.add('intro-lock');
        introButtons[0].focus();

        introButtons.forEach((button) => {
            button.addEventListener('click', () => {
                if (introOverlay.classList.contains('is-opening')) return;

                if (button.dataset.choice) {
                    recordChoice(button.dataset.choice);
                }

                introOverlay.classList.add('is-opening');
                introOverlay.setAttribute('aria-hidden', 'true');
                introButtons.forEach((introButton) => {
                    introButton.disabled = true;
                });
                spotifyPlayRequested = true;
                if (spotifyControllerReady) spotifyController.play();

                window.setTimeout(() => {
                    introOverlay.remove();
                    document.body.classList.remove('intro-lock');
                    const openModalButton = document.getElementById('open-modal-btn');
                    if (openModalButton) openModalButton.click();
                }, 1400);
            });
        });
    }

    // Animar estrellas al cargar
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.7 + 0.3};
            animation: twinkle ${2 + Math.random() * 2}s infinite;
            animation-delay: ${Math.random() * 3}s;
        `;
        starsContainer.appendChild(star);
    }
    
    // Hacer las tarjetas más interactivas con sonido
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = 'fadeInUp 0.6s ease-out';
            }, 10);
            
            // Pequeño confeti al hacer clic
            if (Math.random() > 0.7) {
                createConfetti();
            }
        });
    });
    
    // Agregar parallax al scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        const scrollY = window.scrollY;
        header.style.transform = `translateY(${scrollY * 0.5}px)`;
    });
});

// Función para mostrar una flor animada
function showFlower() {
    const flowerEmojis = ['🌹', '🌸', '🌺', '🌻', '🌷'];
    const randomFlower = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
    
    // Crear múltiples flores
    for (let i = 0; i < 5; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.textContent = randomFlower;
        
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight * 0.6;
        const randomDelay = i * 0.2;
        
        flower.style.left = randomX + 'px';
        flower.style.top = randomY + 'px';
        flower.style.animationDelay = randomDelay + 's';
        
        document.body.appendChild(flower);
        
        // Remover la flor después de la animación
        setTimeout(() => {
            flower.remove();
        }, (4 + randomDelay) * 1000);
    }
    
    // Mostrar mensaje de regalo
    const giftMessage = document.createElement('div');
    giftMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: 700;
        z-index: 999;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: popIn 0.5s ease-out;
        text-align: center;
    `;
    
    const messages = [
        '¡Un regalo especial para ti! 🌹',
        '¡Gracias por tu presencia! 🌸',
        '¡Tu amistad es un regalo! 🌺',
        '¡Te quiero mucho! 💐',
        '¡Eres mi mejor regalo! ✨'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    giftMessage.textContent = randomMessage;
    document.body.appendChild(giftMessage);
    
    // Remover el mensaje
    setTimeout(() => {
        giftMessage.style.animation = 'popOut 0.5s ease-out';
        setTimeout(() => {
            giftMessage.remove();
        }, 500);
    }, 3500);
    
    // Vibraciones
    if (navigator.vibrate) {
        navigator.vibrate([50, 30, 50, 30, 50, 30, 200]);
    }
}

// Crear efecto de estrellas que parpadean
const style = document.createElement('style');
style.innerHTML = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

let spotifyController = null;
let spotifyControllerReady = false;
let spotifyPlayRequested = false;

// Pega aquí la URL "/exec" de tu Apps Script desplegado.
const CHOICE_LOG_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw2eFwTmSPW_3U1GHv1h13eAHLP5407yyqB8J11ePMKmuwTgRi1GxoveLq5LSKQ_tPU/exec';
const CHOICE_LOG_STORAGE_KEY = 'letter-choice-log';

function getChoiceLog() {
    try {
        const entries = JSON.parse(localStorage.getItem(CHOICE_LOG_STORAGE_KEY) || '[]');
        return Array.isArray(entries) ? entries : [];
    } catch (error) {
        console.error('No se pudo leer el registro local de elecciones.', error);
        return [];
    }
}

function saveChoiceToLocalLog(entry) {
    try {
        const entries = getChoiceLog();
        entries.push(entry);
        localStorage.setItem(CHOICE_LOG_STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
        console.error('No se pudo guardar la elección en este navegador.', error);
    }
}

async function sendChoiceToGoogleSheets(entry) {
    if (!CHOICE_LOG_ENDPOINT) return false;

    try {
        await fetch(CHOICE_LOG_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(entry),
            mode: 'cors'
        });
        return true;
    } catch (error) {
        console.error('No se pudo enviar la elección a Google Sheets.', error);
        return false;
    }
}

function recordChoice(choice) {
    const entry = {
        id: (globalThis.crypto?.randomUUID && crypto.randomUUID()) || `${Date.now()}-${Math.random()}`,
        choice: String(choice),
        timestamp: new Date().toISOString()
    };

    saveChoiceToLocalLog(entry);
    sendChoiceToGoogleSheets(entry);
    return entry;
}

window.choiceLogger = {
    getEntries: getChoiceLog,
    getStats: () => {
        const entries = getChoiceLog();
        return {
            total: entries.length,
            choice16: entries.filter((entry) => entry.choice === '16').length,
            choice17: entries.filter((entry) => entry.choice === '17').length
        };
    },
    exportCsv: () => {
        const entries = getChoiceLog();
        const rows = ['id,choice,timestamp', ...entries.map((entry) =>
            `${entry.id},${entry.choice},"${entry.timestamp}"`
        )];
        const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'elecciones.csv';
        link.click();
        URL.revokeObjectURL(url);
    }
};

window.onSpotifyIframeApiReady = (iframeApi) => {
    const spotifyEmbed = document.getElementById('spotify-embed');
    if (!spotifyEmbed) return;

    iframeApi.createController(spotifyEmbed, {
        width: 320,
        height: 352,
        uri: 'spotify:playlist:0MO2zFk2HFeBgIPhKsdM2S'
    }, (controller) => {
        spotifyController = controller;
        spotifyController.addListener('ready', () => {
            spotifyControllerReady = true;
            if (spotifyPlayRequested) spotifyController.play();
        });
    });
};

const spotifyApiScript = document.createElement('script');
spotifyApiScript.src = 'https://open.spotify.com/embed/iframe-api/v1';
spotifyApiScript.async = true;
spotifyApiScript.addEventListener('error', () => {
    console.error('No se pudo cargar la API del reproductor de Spotify.');
});
document.head.appendChild(spotifyApiScript);

// --- Modal y Carrusel ---
(function(){
    const openBtn = document.getElementById('open-modal-btn');
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    let current = 0;
    let autoplayTimer = null;

    function showSlide(index){
        current = (index + slides.length) % slides.length;

        slides.forEach((s,i)=> {
            s.classList.toggle('active', i === current);
        });
    }

    function next(){ showSlide(current+1); }
    function prev(){ showSlide(current-1); }

    function openModal(){
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        startAutoplay();
    }

    function closeModal(){
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
        stopAutoplay();
    }

    function startAutoplay(){
        stopAutoplay();
        autoplayTimer = setInterval(next, 4000);
    }

    function stopAutoplay(){
        if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', (e)=>{ if (e.target===backdrop) closeModal(); });
    if (prevBtn) prevBtn.addEventListener('click', (e)=>{ e.stopPropagation(); prev(); });
    if (nextBtn) nextBtn.addEventListener('click', (e)=>{ e.stopPropagation(); next(); });

    document.addEventListener('keydown', (e)=>{
        if (backdrop && !backdrop.classList.contains('hidden')){
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        }
    });

    // Indicador táctil: deslizar
    // Arrastrar carrusel con mouse + táctil
const track = document.querySelector('.carousel-track');

let startX = 0;
let isDragging = false;

if(track){

    track.style.cursor = "grab";

    // Mouse presionado
    track.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
        track.style.cursor = "grabbing";
        e.preventDefault();
    });


    // Movimiento del mouse
    window.addEventListener("mousemove", (e) => {
        if(!isDragging) return;

        const dx = e.clientX - startX;

        if(Math.abs(dx) > 60){

            if(dx < 0){
                next();
            } else {
                prev();
            }

            isDragging = false;
            track.style.cursor = "grab";
        }
    });


    // Soltar mouse
    window.addEventListener("mouseup", () => {
        isDragging = false;
        track.style.cursor = "grab";
    });



    // Touch móvil
    track.addEventListener("touchstart", (e)=>{
        startX = e.touches[0].clientX;
    }, {passive:true});


    track.addEventListener("touchend", (e)=>{

        const dx = e.changedTouches[0].clientX - startX;

        if(dx < -40){
            next();
        }

        if(dx > 40){
            prev();
        }

    });

}

    // Inicializar slide visible
    if (slides.length) showSlide(0);
})();
