// Textos da carta para digitação
const letterTexts = [
    "Olha meu bem, eu sei que agente ta se conhecendo e tudo. Mais voce tornou meus dias simplesmente incriveis, nos se divertimos tanto juntos e fazendo a vida um do outro algo maravilhoso. Desde que voce entrou na minha vida sinceramente eu so tenho pensando em voce! ❤️",
    "Branca, eu tenho mais defeitos e tambem tenho meus problemas, mais acima de tudo <span class=\"white-neon\">Sabe?</span> eu te amo, estou tentando melhorar cada dia mais pra te fazer feliz, sabe? Quando agente se ve e se encontra e um momento \"magico\" porque agente se entende, se entende de verdade mesmo, quando eu nao estou com voce eu fico perdido, voce me torna outra pessoa, eu sinto que com voce eu posso ser eu mesmo, agente pode ser mais criança um com o outro.",
    "Tudo isso esta se tornando algo muito especial, eu amo tudo em voce\n\neu amo voce\nseu corpo\nseu rosto\n\nEU te amo por completo",
    "e quando digo sou seu e voce diz que e minha, e que realmente somos um do outro, fomos feito um para o outro\neu te amo cada dia mais e espero continuar te amando pelo resto da minha vida,",
    "Voce e incrivel, voce nao so me faz feliz, voce me molda como uma nova pessoa!\n\neu te amo <span class=\"white-neon\">branca</span>, muito mesmo 🤍"
];

// Controle de música
let musicPlaying = false;
let player;
let typingAbort = false;
let heartRiseInterval = null;

// Callback da YouTube API quando estiver pronta
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'f5-IY_Ja1RM',
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        },
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'showinfo': 0,
            'modestbranding': 1,
            'loop': 1,
            'playlist': 'f5-IY_Ja1RM'
        }
    });
}

function onPlayerReady(event) {
    console.log('Player YouTube pronto!');
    event.target.setVolume(15);
}

function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        musicPlaying = true;
    } else if (event.data == YT.PlayerState.PAUSED || event.data == YT.PlayerState.ENDED) {
        musicPlaying = false;
    }
}

// Digitação suave de cada parágrafo
async function typeText(element, text, speed = 45) {
    element.textContent = '';
    element.classList.remove('reveal');
    element.style.opacity = '1';

    return new Promise(resolve => {
        let index = 0;
        let currentHtml = '';
        let tagBuffer = '';
        let inTag = false;

        function write() {
            if (typingAbort) {
                resolve();
                return;
            }
            if (index < text.length) {
                const char = text[index++];

                if (inTag) {
                    tagBuffer += char;
                    if (char === '>') {
                        currentHtml += tagBuffer;
                        tagBuffer = '';
                        inTag = false;
                    }
                } else if (char === '<') {
                    inTag = true;
                    tagBuffer = char;
                } else {
                    currentHtml += char;
                }

                element.innerHTML = currentHtml + tagBuffer;
                setTimeout(write, speed);
            } else {
                element.classList.add('reveal');
                resolve();
            }
        }
        write();
    });
}

// Criar explosão de confete
function createConfettiExplosion() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#667eea', '#764ba2', '#ff69b4', '#ffd700', '#ff6b6b'];
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle confetti';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '0%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (Math.random() * 8 + 5) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        particle.style.animationDelay = (Math.random() * 0.3) + 's';
        particle.style.transform = `translateX(${(Math.random() - 0.5) * 200}px)`;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), 5000);
    }
}

function createHeartRain() {
    const particlesContainer = document.getElementById('particles');
    const hearts = ['🤍', '❤', '💗'];

    for (let i = 0; i < 14; i++) {
        const heart = document.createElement('div');
        heart.className = 'particle heart-rise';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 16 + 14) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = (Math.random() * 0.5) + 's';
        particlesContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 9000);
    }
}

function startHeartRain() {
    if (heartRiseInterval) return;
    createHeartRain();
    heartRiseInterval = setInterval(createHeartRain, 1200);
}

function stopHeartRain() {
    if (heartRiseInterval) {
        clearInterval(heartRiseInterval);
        heartRiseInterval = null;
    }
}

function createTitleHearts() {
    const layer = document.getElementById('titleHeartLayer');
    if (!layer) return;
    const hearts = ['🤍', '❤'];

    for (let i = 0; i < 6; i++) {
        const heart = document.createElement('div');
        heart.className = 'title-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = `${40 + Math.random() * 20}%`;
        heart.style.fontSize = `${Math.random() * 10 + 14}px`;
        heart.style.animationDuration = `${Math.random() * 1.2 + 1.6}s`;
        heart.style.animationDelay = `${Math.random() * 0.4}s`;
        layer.appendChild(heart);
        setTimeout(() => heart.remove(), 3600);
    }
}

// Criar efeito de partículas (corações)
function createHeartExplosion() {
    const colors = ['💕', '❤️', '🌹', '💖', '✨'];
    const particlesContainer = document.getElementById('particles');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle heart';
        particle.textContent = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
        particle.style.opacity = Math.random() * 0.7 + 0.3;
        particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
        particle.style.animationDelay = (Math.random() * 0.5) + 's';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), 8000);
    }
}

// Função para abrir a carta
async function openLetter() {
    typingAbort = false;
    const welcome = document.getElementById('welcome');
    const letter = document.getElementById('letter');
    
    welcome.style.display = 'none';
    letter.style.display = 'grid';
    
    // Criar efeitos especiais
    createHeartExplosion();
    createConfettiExplosion();
    
    // Tentar ativar música do YouTube
    if (player && !musicPlaying) {
        player.playVideo();
    }
    
    // Revelar o texto da carta
    const typingElements = document.querySelectorAll('.typing-text');
    const letterBody = document.getElementById('letterBody');
    letterBody.scrollTop = 0;
    await new Promise(resolve => setTimeout(resolve, 500));

    for (let i = 0; i < typingElements.length; i++) {
        if (typingAbort) break;
        const element = typingElements[i];
        if (i < letterTexts.length) {
            const speed = i === 4 ? 68 : 42;
            await typeText(element, letterTexts[i], speed);
            if (i === 4) {
                element.classList.add('neon-phrase');
            }
            if (typingAbort) break;
            letterBody.scrollTop = letterBody.scrollHeight;
            await new Promise(resolve => setTimeout(resolve, 520));
        }
    }

    if (!typingAbort) {
        const subtitle = document.querySelector('.title-subtitle');
        if (subtitle) subtitle.classList.add('visible');
        startHeartRain();
        createTitleHearts();
    }
}


// Função para fechar a carta
function closeLetter() {
    typingAbort = true;
    const welcome = document.getElementById('welcome');
    const letter = document.getElementById('letter');
    const typingElements = document.querySelectorAll('.typing-text');

    typingElements.forEach(el => {
        el.textContent = '';
        el.classList.remove('reveal');
        el.style.opacity = '0';
    });

    const subtitle = document.querySelector('.title-subtitle');
    if (subtitle) subtitle.classList.remove('visible');

    document.querySelectorAll('.title-heart').forEach(el => el.remove());
    stopHeartRain();
    
    letter.style.display = 'none';
    welcome.style.display = 'grid';
}

// Criar partículas flutuantes contínuas no fundo
function createContinuousParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['💕', '✨', '🌹'];
    
    setInterval(() => {
        if (document.getElementById('welcome').style.display !== 'none') {
            const particle = document.createElement('div');
            particle.className = 'particle heart';
            particle.textContent = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.fontSize = (Math.random() * 15 + 10) + 'px';
            particle.style.opacity = Math.random() * 0.5 + 0.2;
            particle.style.animationDuration = (Math.random() * 5 + 4) + 's';
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 10000);
        }
    }, 500);
}

// Adicionar interatividade ao título
function addTitleAnimation() {
    const title = document.querySelector('.title');
    
    if (title) {
        title.addEventListener('mouseover', () => {
            title.style.transform = 'scale(1.05)';
        });
        
        title.addEventListener('mouseout', () => {
            title.style.transform = 'scale(1)';
        });
    }
}

// Iniciar partículas quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    createContinuousParticles();
    addTitleAnimation();
    
    console.log('Site pronto! Clique em "Abrir Carta" para começar a mágica 💝');
});

// Fechar a carta ao clicar fora dela
document.addEventListener('click', (e) => {
    const letter = document.getElementById('letter');
    if (letter && letter.style.display !== 'none' && e.target === letter) {
        closeLetter();
    }
});

// Permitir fechar com a tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const letter = document.getElementById('letter');
        if (letter && letter.style.display !== 'none') {
            closeLetter();
        }
    }
});
