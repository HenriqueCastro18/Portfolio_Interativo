(function() {
    const lightObject = document.getElementById('light-object');
    const lanternContainer = document.getElementById('lantern-container');
    const lanternPendulum = document.getElementById('lantern-pendulum');
    const lampadaContainer = document.querySelector('.lampada-container');
    const quadroInterruptor = document.querySelector('.quadro-interruptor');
    const body = document.body;
    const lanternFlame = document.querySelector('.lantern-flame');
    const certificadoSecao = document.querySelector('.certificado-secao');
    const livroMiniatura = document.getElementById('livro-miniatura');

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;
    
    let isCandleOverLantern = false; 
    let isCandlePlacedInLantern = false; 
    let isLanternLit = false; 

    let candleX = 0;
    let candleY = 0;

    const candleGlowRadius = 150; 

    function hideElements() {
        lampadaContainer.style.opacity = '0';
        lanternPendulum.style.opacity = '0';
        quadroInterruptor.style.opacity = '0.09';
        lanternFlame.classList.add('hidden'); 
    }

    function initializeCandlePosition() {
        candleX = window.innerWidth * 0.5;
        candleY = window.innerHeight * 0.7;

        lightObject.style.left = `${candleX}px`;
        lightObject.style.top = `${candleY}px`;

        document.body.style.setProperty('--candle-x', `${candleX}px`);
        document.body.style.setProperty('--candle-y', `${candleY}px`);
    }

    initializeCandlePosition();
    hideElements();
    window.addEventListener('resize', initializeCandlePosition);
    lightObject.addEventListener('mousedown', (e) => {
        if (!lightObject.classList.contains('active') || isCandlePlacedInLantern) return; 
        isDragging = true;
        offsetX = e.clientX - candleX;
        offsetY = e.clientY - candleY;
        e.preventDefault();
    });

    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            if (isCandleOverLantern && !isLanternLit) {
                lightLantern();
                isCandlePlacedInLantern = true;
            }
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging || !lightObject.classList.contains('active') || isCandlePlacedInLantern) return; 
        
        candleX = e.clientX - offsetX;
        candleY = e.clientY - offsetY;
        
        lightObject.style.left = `${candleX}px`;
        lightObject.style.top = `${candleY}px`;
        
        document.body.style.setProperty('--candle-x', `${candleX}px`);
        document.body.style.setProperty('--candle-y', `${candleY}px`);

        updateCandleOverLantern(); 
    });
    lightObject.addEventListener('touchstart', (e) => {
        if (!lightObject.classList.contains('active') || isCandlePlacedInLantern) return;
        isDragging = true;
        const touch = e.touches[0];
        offsetX = touch.clientX - candleX;
        offsetY = touch.clientY - candleY;
        e.preventDefault();
    }, { passive: false });

    document.addEventListener('touchend', () => {
        if (isDragging) {
            isDragging = false;
            if (isCandleOverLantern && !isLanternLit) {
                lightLantern();
                isCandlePlacedInLantern = true;
            }
        }
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDragging || !lightObject.classList.contains('active') || isCandlePlacedInLantern) return;
        
        const touch = e.touches[0];
        candleX = touch.clientX - offsetX;
        candleY = touch.clientY - offsetY;
        
        lightObject.style.left = `${candleX}px`;
        lightObject.style.top = `${candleY}px`;
        
        document.body.style.setProperty('--candle-x', `${candleX}px`);
        document.body.style.setProperty('--candle-y', `${candleY}px`);

        updateCandleOverLantern();
        e.preventDefault();
    }, { passive: false });

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function updateElementOpacity(element, minOpacity, maxOpacity) {
        if (!lightObject.classList.contains('active') || isCandlePlacedInLantern || isLanternLit) { 
            if (isLanternLit) {
                element.style.opacity = '1';
                element.style.transition = 'none'; 
            }
            return;
        }
        
        const candleRect = lightObject.getBoundingClientRect();
        const itemRect = element.getBoundingClientRect();
        
        const candleCenterX = candleRect.left + candleRect.width / 2;
        const candleCenterY = candleRect.top + candleRect.height / 2;
        
        const itemCenterX = itemRect.left + itemRect.width / 2;
        const itemCenterY = itemRect.top + itemRect.height / 2;
        
        const dx = candleCenterX - itemCenterX;
        const dy = candleCenterY - itemCenterY;
        const distance = Math.hypot(dx, dy);

        const maxDistance = 150; 

        let factor = 1 - (distance / maxDistance);
        factor = clamp(factor, 0, 1);

        const finalOpacity = minOpacity + (maxOpacity - minOpacity) * factor;

        element.style.transition = 'opacity 0.2s ease-out';
        element.style.opacity = finalOpacity.toFixed(2);
        
        return finalOpacity;
    }

    function updateLampadaIluminada() {
        const minOpacity = 0;
        const maxOpacity = 0.7;
        updateElementOpacity(lampadaContainer, minOpacity, maxOpacity);
    }

    function updateInterruptorIluminado() {
        const minOpacity = 0.09;
        const maxOpacity = 0.7;
        updateElementOpacity(quadroInterruptor, minOpacity, maxOpacity);
    }
    
    function updateLanternIluminada() {
        if (!lightObject.classList.contains('active') || isCandlePlacedInLantern || isLanternLit) { 
            if (isLanternLit) {
                lanternPendulum.style.opacity = '1';
                lanternPendulum.style.transition = 'none';
            }
            return;
        }
        
        const candleRect = lightObject.getBoundingClientRect();
        const lanternRect = lanternPendulum.getBoundingClientRect();
        
        const candleCenterX = candleRect.left + candleRect.width / 2;
        const candleCenterY = candleRect.top + candleRect.height / 2;
        
        const lanternCenterX = lanternRect.left + lanternRect.width / 2;
        const lanternCenterY = lanternRect.top + lanternRect.height / 2;
        
        const dx = candleCenterX - lanternCenterX;
        const dy = candleCenterY - lanternCenterY;
        const distance = Math.hypot(dx, dy);

        const maxDistance = 350;
        const maxOpacity = 0.3;

        let factor = 1 - (distance / maxDistance);
        factor = clamp(factor, 0, 1);
        const finalOpacity = maxOpacity * factor;

        lanternPendulum.style.transition = 'opacity 0.2s ease-out';
        lanternPendulum.style.opacity = finalOpacity.toFixed(2);
    }

    function updateCandleOverLantern() {
        if (isLanternLit) return;

        const candleRect = lightObject.getBoundingClientRect();
        const lanternRect = lanternContainer.getBoundingClientRect(); 
        
        const overlapThreshold = 0.6; 

        const isOverlappingX = candleRect.right > lanternRect.left && candleRect.left < lanternRect.right;
        const isOverlappingY = candleRect.bottom > lanternRect.top && candleRect.top < lanternRect.bottom;
        
        const overlapX = Math.max(0, Math.min(candleRect.right, lanternRect.right) - Math.max(candleRect.left, lanternRect.left));
        const overlapY = Math.max(0, Math.min(candleRect.bottom, lanternRect.bottom) - Math.max(candleRect.top, lanternRect.top));
        
        const candleArea = candleRect.width * candleRect.height;
        const overlapArea = overlapX * overlapY;

        if (isOverlappingX && isOverlappingY && (overlapArea / candleArea) > overlapThreshold) {
            isCandleOverLantern = true;
        } else {
            isCandleOverLantern = false;
        }
    }

    function lightLantern() {
        if (isLanternLit) return; 

        isLanternLit = true;
        lightObject.style.opacity = '0'; 
        lightObject.style.pointerEvents = 'none'; 
        
        lanternFlame.classList.remove('hidden'); 
        lanternContainer.classList.add('aceso'); 
        lanternPendulum.classList.add('aceso'); 

        lampadaContainer.style.transition = 'opacity 0.5s ease-in-out';
        lampadaContainer.style.opacity = '1';

        quadroInterruptor.style.transition = 'opacity 0.5s ease-in-out';
        quadroInterruptor.style.display = 'none'; 

        lanternPendulum.style.transition = 'opacity 0.5s ease-in-out';
        lanternPendulum.style.opacity = '1';
        
        const lanternGlass = lanternContainer.querySelector('.lantern-glass');
        if (lanternGlass) {
            lanternGlass.classList.add('aceso');
        }
        
        body.classList.remove('vela-acesa');
        body.classList.add('lampiao-aceso');
        document.body.style.overflow = 'auto';

        if (certificadoSecao) {
            certificadoSecao.style.display = 'block';
            if (typeof window.mostrarCertificados === 'function') {
                window.mostrarCertificados();
            }
        }

        if (livroMiniatura) {
            livroMiniatura.style.opacity = '1';
            livroMiniatura.style.visibility = 'visible';
        }

        lampadaContainer.classList.remove('queimada-efeito');

        const lanternRect = lanternPendulum.getBoundingClientRect();
        document.body.style.setProperty('--candle-x', `${lanternRect.left + lanternRect.width / 2}px`);
        document.body.style.setProperty('--candle-y', `${lanternRect.top + lanternRect.height / 2}px`);
    }

    window.animateCandle = function() {
        if (!isCandlePlacedInLantern) { 
            lightObject.style.left = `${candleX}px`;
            lightObject.style.top = `${candleY}px`;
        }
        
        if (lightObject.classList.contains('active') && !isCandlePlacedInLantern) {
            updateLampadaIluminada();
            updateInterruptorIluminado();
            updateLanternIluminada();
        }

        requestAnimationFrame(animateCandle);
    };

    requestAnimationFrame(window.animateCandle);
})();