(function () {
    const interruptor = document.getElementById('interruptor');
    const lampada = document.getElementById('lampada');
    const lampadaContainer = document.querySelector('.lampada-container');
    const quadroInterruptor = document.querySelector('.quadro-interruptor');
    const body = document.body;

    const messageOne = document.getElementById('message-one');
    const lightObject = document.getElementById('light-object');
    const lanternpendulum = document.getElementById('lantern-pendulum');
    const lanternContainer = document.getElementById('lantern-container');

    let isExploding = false;
    let isLampPermanentlyOff = false;

    

    async function lampBurnOut() {
        if (isExploding || isLampPermanentlyOff) return;
        isExploding = true;

        lampada.style.animation = 'light-flicker 0.3s steps(1) 3 forwards';
        body.style.animation = 'flicker-cycle 0.3s steps(1) 3 forwards';
        lampadaContainer.style.animation = 'opacity-flicker 0.3s steps(1) 3 forwards';
        quadroInterruptor.style.animation = 'opacity-flicker-quadro 0.3s steps(1) 3 forwards';

        setTimeout(async () => {
            lampada.classList.remove('quebrada');
            interruptor.classList.remove('ligado');

            lampada.style.animation = 'none';
            body.style.animation = 'none';
            lampadaContainer.style.animation = 'none';
            quadroInterruptor.style.animation = 'none';
            await window.showMessageSequence();

            lampadaContainer.classList.add('queimada-efeito');
            lightObject.classList.add('active');
            body.classList.add('vela-acesa');
        }, 900);
    }

    interruptor.addEventListener('click', () => {
        if (isLampPermanentlyOff || isExploding) return;

        const estaLigado = interruptor.classList.contains('ligado');

        if (!estaLigado) {
            lampBurnOut();
        }
    });
})();