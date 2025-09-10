(function () {
    const message = document.getElementById('message-one');
    const messages = [
        "Parece que a lampada queimou",
        "Está escuro aqui.",
        "Bom, está vela deve servir",
        "Preciso encontrar algo para acender e iluminar este quarto."
    ];

    function typeWriter(element, text, speed) {
        let i = 0;
        element.textContent = '';
        element.style.width = '0';
        element.classList.add('show');
        return new Promise(resolve => {
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    element.style.borderRight = 'none';
                    resolve();
                }
            }
            type();
        });
    }

    window.showMessageSequence = async function () {
        for (let i = 0; i < messages.length; i++) {
            await typeWriter(message, messages[i], 70);
            await new Promise(r => setTimeout(r, 1500));
            if (i < messages.length - 1) {
                message.classList.remove('show');
                message.textContent = '';
            }
        }

        await new Promise(r => setTimeout(r, 1000));
        message.classList.remove('show');
        message.textContent = '';
    }
})();