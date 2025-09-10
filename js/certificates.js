window.mostrarCertificados = () => {
    const quadros = document.querySelectorAll('.quadro-certificado');
    const modal = document.getElementById('modalCertificado');
    const modalImg = document.getElementById('imagemModal');
    const fecharModal = document.querySelector('.fechar-modal');

    function abrirModal(src) {
        modal.style.display = 'flex';
        modalImg.src = src;
    }
    function fecharModalFunction() {
        modal.style.display = 'none';
    }

    quadros.forEach((quadro, index) => {
        setTimeout(() => {
            quadro.classList.add('visivel');
        }, 200 * index); 
    });

    quadros.forEach(quadro => {
        quadro.addEventListener('click', () => {
            const imgSrc = quadro.querySelector('img').src;
            abrirModal(imgSrc);
        });
    });

    fecharModal.addEventListener('click', fecharModalFunction);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            fecharModalFunction();
        }
    });
};