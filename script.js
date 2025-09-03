document.addEventListener('DOMContentLoaded', function() {
    const letterClosed = document.getElementById('letterClosed');
    const letterOpen = document.getElementById('letterOpen');
    const paper = document.getElementById('paper');
    const transitionMessage = document.getElementById('transitionMessage');
    const tvContainer = document.getElementById('tvContainer');
    const video1 = document.getElementById('video1');
    const resetContainer = document.getElementById('resetContainer');
    const resetBtn = document.getElementById('resetBtn');
    const song1 = document.getElementById('song1');
    
    let isLetterOpened = false;
    let isVideoPlaying = false;
    
    // Função para tocar música com fade in
    function playMusicWithFade() {
        song1.volume = 0;
        song1.play().then(() => {
            // Fade in da música
            const fadeIn = setInterval(() => {
                if (song1.volume < 0.7) {
                    song1.volume += 0.05;
                } else {
                    clearInterval(fadeIn);
                }
            }, 100);
        }).catch(error => {
            console.log('Erro ao tocar música:', error);
        });
    }
    
    // Função para parar música com fade out
    function stopMusicWithFade() {
        const fadeOut = setInterval(() => {
            if (song1.volume > 0.05) {
                song1.volume -= 0.05;
            } else {
                song1.volume = 0;
                song1.pause();
                clearInterval(fadeOut);
            }
        }, 100);
    }
    
    // Função para abrir a carta
    function openLetter() {
        if (isLetterOpened) return;
        
        isLetterOpened = true;
        
        // Adiciona classe de abertura
        letterClosed.classList.add('opening');
        
        // Toca a música
        playMusicWithFade();
        
        // Após a animação da carta, mostra o papel
        setTimeout(() => {
            letterClosed.style.display = 'none';
            letterOpen.style.display = 'flex';
            
            // Anima o papel saindo
            setTimeout(() => {
                paper.classList.add('show');
                // Limpa o texto imediatamente para evitar que apareça
                const letterTextElement = document.getElementById('letterText');
                letterTextElement.innerHTML = '';
                // Inicia a digitação após 1.5 segundos
                setTimeout(() => {
                    startTyping();
                }, 1500);
                // A rolagem automática foi removida - agora só digitação
            }, 300);
        }, 1000);
        
        // A mensagem de transição agora só aparece quando a rolagem terminar completamente
    }
    
    // Função para mostrar mensagem de transição
    function showTransitionMessage() {
        transitionMessage.style.display = 'block';
        
        // Após a mensagem, para a música e mostra o vídeo
        setTimeout(() => {
            stopMusicWithFade();
            showVideo();
        }, 3000);
    }
    
    // Função para mostrar o vídeo
    function showVideo() {
        transitionMessage.style.display = 'none';
        tvContainer.style.display = 'block';
        
        setTimeout(() => {
            tvContainer.classList.add('show');
            video1.play().then(() => {
                isVideoPlaying = true;
            }).catch(error => {
                console.log('Erro ao tocar vídeo:', error);
            });
        }, 500);
        
        // Quando o vídeo terminar, mostra o botão de reset
        video1.addEventListener('ended', () => {
            showResetButton();
        });
    }
    
    // Função para mostrar botão de reset
    function showResetButton() {
        resetContainer.style.display = 'block';
    }
    
    // Função para resetar o site
    function resetSite() {
        // Para o vídeo se estiver tocando
        if (isVideoPlaying) {
            video1.pause();
            video1.currentTime = 0;
            isVideoPlaying = false;
        }
        
        // Para a música
        song1.pause();
        song1.currentTime = 0;
        song1.volume = 0.7;
        
        // Reseta todas as variáveis
        isLetterOpened = false;
        
        // Esconde todos os elementos
        letterOpen.style.display = 'none';
        transitionMessage.style.display = 'none';
        tvContainer.style.display = 'none';
        resetContainer.style.display = 'none';
        
        // Remove classes de animação
        letterClosed.classList.remove('opening');
        paper.classList.remove('show');
        tvContainer.classList.remove('show');
        
        // Mostra a carta fechada novamente
        letterClosed.style.display = 'block';
    }
    
    // Event listeners
    letterClosed.addEventListener('click', openLetter);
    resetBtn.addEventListener('click', resetSite);
    
    // Adiciona efeito de hover na carta
    letterClosed.addEventListener('mouseenter', () => {
        if (!isLetterOpened) {
            letterClosed.style.transform = 'scale(1.05)';
        }
    });
    
    letterClosed.addEventListener('mouseleave', () => {
        if (!isLetterOpened) {
            letterClosed.style.transform = 'scale(1)';
        }
    });
    
    // Adiciona efeitos de partículas flutuantes
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = Math.random() * 25 + 15 + 'px';
        heart.style.opacity = Math.random() * 0.6 + 0.4;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = `floatUp ${Math.random() * 4 + 5}s linear forwards`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 9000);
    }
    

    
    // Adiciona CSS para animação das partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg) scale(0.5);
                opacity: 0.7;
            }
            50% {
                transform: translateY(-50vh) rotate(180deg) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg) scale(0.5);
                opacity: 0;
            }
        }
        

    `;
    document.head.appendChild(style);
    
    // Cria partículas flutuantes periodicamente
    setInterval(createFloatingHeart, 1500);
    
    // Adiciona efeito de brilho na carta
    function addGlowEffect() {
        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.top = '50%';
        glow.style.left = '50%';
        glow.style.transform = 'translate(-50%, -50%)';
        glow.style.width = '120%';
        glow.style.height = '120%';
        glow.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)';
        glow.style.borderRadius = '15px';
        glow.style.pointerEvents = 'none';
        glow.style.animation = 'pulse 2s ease-in-out infinite';
        
        const envelope = document.querySelector('.envelope');
        envelope.style.position = 'relative';
        envelope.appendChild(glow);
        
        // Adiciona CSS para animação de pulse
        const pulseStyle = document.createElement('style');
        pulseStyle.textContent = `
            @keyframes pulse {
                0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
                50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.05); }
            }
        `;
        document.head.appendChild(pulseStyle);
    }
    
    // Adiciona efeito de brilho após um tempo
    setTimeout(addGlowEffect, 1000);
    
    // Adiciona efeito de digitação parágrafo por parágrafo
    function typeWriterByParagraphs(element, paragraphs, speed = 50) {
        let currentParagraph = 0;
        element.innerHTML = '';
        
        function typeParagraph() {
            if (currentParagraph < paragraphs.length) {
                const paragraph = paragraphs[currentParagraph];
                let i = 0;
                
                function type() {
                    if (i < paragraph.length) {
                        const char = paragraph.charAt(i);
                        if (char === '<') {
                            // Pula tags HTML
                            const tagEnd = paragraph.indexOf('>', i);
                            if (tagEnd !== -1) {
                                element.innerHTML += paragraph.substring(i, tagEnd + 1);
                                i = tagEnd + 1;
                            } else {
                                element.innerHTML += char;
                                i++;
                            }
                        } else {
                            element.innerHTML += char;
                            i++;
                        }
                        
                        // Verifica se precisa fazer scroll durante a digitação
                        const paperContent = element.parentElement;
                        if (paperContent.scrollHeight > paperContent.clientHeight) {
                            paperContent.scrollTop = paperContent.scrollHeight;
                        }
                        
                        setTimeout(type, speed);
                    } else {
                        // Terminou o parágrafo, adiciona quebra de linha e pausa
                        element.innerHTML += '<br><br>';
                        currentParagraph++;
                        
                        // Auto-scroll para baixo quando necessário
                        const paperContent = element.parentElement;
                        if (paperContent.scrollHeight > paperContent.clientHeight) {
                            // Scroll suave para baixo
                            paperContent.scrollTop = paperContent.scrollHeight;
                        }
                        
                        // Pausa entre parágrafos (2 segundos)
                        setTimeout(() => {
                            typeParagraph();
                        }, 2000);
                    }
                }
                
                type();
            } else {
                // Terminou todos os parágrafos
                setTimeout(() => {
                    element.style.setProperty('--cursor', 'none');
                }, 1000);
                
                // Após terminar de digitar, aguarda 5 segundos e mostra o vídeo
                setTimeout(() => {
                    showTransitionMessage();
                }, 5000);
            }
        }
        
        typeParagraph();
    }
    
    // Função para adicionar efeito de digitação após a carta abrir
    function startTyping() {
        if (isLetterOpened) {
            const letterTextElement = document.getElementById('letterText');
            // Parágrafos separados para digitação individual
            const paragraphs = [
                `OI, eu não sou tão bom com palavras e nem tão bom escrevendo como você, eu não costumo escrever cartas e nem nada do tipo, mas essa aqui é pra você, e de uma maneira bem especial, bem diferente.`,
                
                `Eu não estava esperando nada daquela menina que conheci no Roblox. Era só mais um dia comum, mais uma partida, mais uma conversa aleatória. Mas quem diria, né? Quem diria que aquela menina iria se tornar alguém tão importante pra mim? Quem diria que ela se apaixonaria por mim? E quem diria... que eu me apaixonaria por ela?`,
                
                `E eu digo isso com o coração cheio, me apaixonei de verdade. Não por uma ilusão, não por uma ideia, mas por você, do jeitinho que você é. Meiga, simpática, divertida, inteligente e linda. Linda de um jeito que vai muito além da aparência. Claro, você é maravilhosa por fora, eu já te vi, e posso confirmar, você é uma princesa. Mas o que me pegou de verdade foi o que tem dentro. O jeito como você fala comigo, como se importa, como me faz sorrir mesmo quando o dia tá uma bagunça. O brilho do seu olhar, mesmo do outro lado da tela, consegue alcançar o meu coração.`,
                
                `É estranho e mágico ao mesmo tempo pensar que a gente nunca se viu pessoalmente. Mas eu sei o que sinto. Sei o que acontece aqui dentro quando você aparece, quando você me manda mensagem, quando você me chama do seu jeitinho. É real. Você é real. E o que a gente tem, por mais que tenha começado em um jogo, se transformou em algo muito mais sério do que eu poderia imaginar.`,
                
                `Tem dias que eu fecho os olhos e fico imaginando a gente juntos de verdade. Imaginando te abraçar pela primeira vez, sentir o teu cheiro, segurar tua mão sem precisar soltar. Ficar em silêncio e ainda assim me sentir completo, só por estar do seu lado. Porque você é o tipo de pessoa que basta existir perto, mesmo que seja em silêncio, pra tudo parecer certo no mundo.`,
                
                `Eu amo cada detalhe seu. A sua voz, seu jeitinho de falar, de brincar, de me acalmar. Amo como você ilumina até os momentos mais escuros.`,
                
                `Você é minha princesa. E isso não é só força de expressão, é o jeito como eu te vejo, como eu te sinto. Você tem a leveza de quem veio pra somar, pra cuidar, pra construir algo de verdade. E, mesmo sem nunca termos nos tocado, eu me sinto tocado por você todos os dias, no coração, na alma, naquilo que é invisível e verdadeiro.`,
                
                `Essa carta é só uma tentativa de colocar em palavras tudo aquilo que o coração sente, mas que muitas vezes não sabe como explicar. Talvez eu nunca encontre as palavras certas, mas o que importa mesmo é que eu sinto, e sinto muito. Muito amor, muita saudade, muita vontade de viver tudo com você.`,
                
                `Então, mesmo com as limitações da distância, quero que você saiba, eu tô aqui. Por você, por nós, pelo que a gente está construindo. E, quando chegar o dia da gente se ver de verdade, de se abraçar pela primeira vez... eu sei que vai ser mágico. Porque você já é mágica pra mim.`,
                
                `Com carinho, com verdade e com amor,<br>de alguém que, sem esperar, te encontrou, e nunca mais quer te perder.`
            ];
            
            typeWriterByParagraphs(letterTextElement, paragraphs, 50);
        }
    }
    
    // Adiciona efeito de parallax no background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('body');
        const speed = scrolled * 0.5;
        parallax.style.backgroundPosition = `center ${speed}px`;
    });
    
    // Adiciona efeito de cursor personalizado
    document.body.style.cursor = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\'%3E%3Cpath fill=\'%23e07a5f\' d=\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z\'/%3E%3C/svg%3E"), auto';
    
    // Adiciona efeito de hover nos botões
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Adiciona efeito de loading inicial
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 300);
    });
    
    // Função de rolagem automática removida - agora só digitação
});
