(function () {
    const lanternContainer = document.getElementById('lantern-container');
    const lanternpendulum = document.getElementById('lantern-pendulum');
    const lampadaContainer = document.querySelector('.lampada-container');
    const quadroInterruptor = document.querySelector('.quadro-interruptor');
    const body = document.body;
    const lightObject = document.getElementById('light-object');
    const certificadoSecao = document.querySelector('.certificado-secao');
    const livroMiniatura = document.getElementById('livro-miniatura');

    let isCandleInLantern = false;

    document.addEventListener('mouseup', () => {
        if (lightObject.classList.contains('active') && !isCandleInLantern) {
            const candleRect = lightObject.getBoundingClientRect();
            const lanternRect = lanternContainer.getBoundingClientRect();

            if (
                candleRect.x < lanternRect.x + lanternRect.width &&
                candleRect.x + candleRect.width > lanternRect.x &&
                candleRect.y < lanternRect.y + lanternRect.height &&
                candleRect.y + candleRect.height > lanternRect.y
            ) {
                isCandleInLantern = true;
                lightObject.style.display = 'none';

                const lanternGlass = lanternContainer.querySelector('.lantern-glass');
                if (lanternGlass) {
                    lanternGlass.classList.add('aceso');
                }

                const lanternFlame = lanternContainer.querySelector('.lantern-flame');
                if (lanternFlame) {
                    lanternFlame.classList.remove('hidden');
                    lanternFlame.style.opacity = '1';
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
                    livroMiniatura.addEventListener('click', () => {
                        if (window.abrirLivro) {
                            window.abrirLivro();
                        }
                    });
                }

                lanternContainer.style.opacity = '1';
                lampadaContainer.style.opacity = '1';
                quadroInterruptor.style.opacity = '1';
                lanternpendulum.style.opacity = '1';

                lampadaContainer.classList.remove('queimada-efeito');
            }
        }
    });
})();