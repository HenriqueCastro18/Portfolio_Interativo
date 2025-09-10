(function () {
    const livroModal = document.getElementById('livro-modal');
    const fecharModalBtn = document.getElementById('fechar-livro-modal');
    const livroContainer = document.getElementById('livro-container');
    const paginas = Array.from(document.querySelectorAll('.livro-pagina'));
    const btnAnterior = document.getElementById('livro-anterior');
    const btnProximo = document.getElementById('livro-proximo');
    const btnAbrirLivro = document.getElementById('btn-abrir-livro');
    const livroMiniatura = document.getElementById('livro-miniatura');

    let paginaAtual = 0;
    let isAnimating = false;
    const numPaginas = paginas.length;

    function resetBookState() {
        paginas.forEach((page, index) => {
            page.classList.toggle('hidden', index !== 0);
            page.style.opacity = '1';
            page.style.zIndex = numPaginas - index;
        });
        paginaAtual = 0;
        updateNavigationButtons();
    }

    function updateNavigationButtons() {
        btnAnterior.classList.toggle('hidden', paginaAtual <= 1);
        btnProximo.classList.toggle('hidden', paginaAtual >= numPaginas - 1);

        if (btnAbrirLivro) {
            btnAbrirLivro.classList.toggle('hidden', paginaAtual > 0);
        }
    }

    function openCover() {
        if (isAnimating || paginaAtual !== 0) return;
        isAnimating = true;

        const capa = paginas[0];
        const primeiraPaginaInterna = paginas[1];

        capa.classList.add('hidden');
        if (primeiraPaginaInterna) {
            primeiraPaginaInterna.classList.remove('hidden');
            primeiraPaginaInterna.style.zIndex = numPaginas;
        }

        paginaAtual = 1;
        updateNavigationButtons();
        isAnimating = false;
    }

    function flipPage(direction) {
        if (isAnimating) return;
        isAnimating = true;

        if (direction === 'next') {
            if (paginaAtual < numPaginas - 1) {
                const paginaAtualElemento = paginas[paginaAtual];
                const proximaPaginaElemento = paginas[paginaAtual + 1];

                paginaAtualElemento.classList.add('hidden');
                proximaPaginaElemento.classList.remove('hidden');
                proximaPaginaElemento.style.zIndex = numPaginas - (paginaAtual + 1);

                paginaAtual++;
                updateNavigationButtons();
            }
        } else if (direction === 'prev') {
            if (paginaAtual > 1) {
                const paginaAtualElemento = paginas[paginaAtual];
                const paginaAnteriorElemento = paginas[paginaAtual - 1];

                paginaAnteriorElemento.classList.remove('hidden');
                paginaAtualElemento.classList.add('hidden');

                paginaAtual--;
                updateNavigationButtons();
            } else if (paginaAtual === 1) {
                const capa = paginas[0];
                const primeiraPaginaInterna = paginas[1];

                capa.classList.remove('hidden');
                primeiraPaginaInterna.classList.add('hidden');

                paginaAtual = 0;
                updateNavigationButtons();
            }
        }

        isAnimating = false;
    }

    function openBookModal() {
        livroModal.classList.add('visible');
        livroContainer.classList.add('aberto');
        livroMiniatura.classList.add('hidden');
        resetBookState();
    }

    function closeBookModal() {
        livroModal.classList.remove('visible');
        livroContainer.classList.remove('aberto');
        livroMiniatura.classList.remove('hidden');
        resetBookState();
    }

    if (livroMiniatura) livroMiniatura.addEventListener('click', openBookModal);
    if (fecharModalBtn) fecharModalBtn.addEventListener('click', closeBookModal);
    if (btnAbrirLivro) btnAbrirLivro.addEventListener('click', openCover);
    if (btnProximo) btnProximo.addEventListener('click', () => flipPage('next'));
    if (btnAnterior) btnAnterior.addEventListener('click', () => flipPage('prev'));

    resetBookState();
})();
