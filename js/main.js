(function() {
    const scriptsToLoad = [
        'js/messages.js',
        'js/lamp.js',
        'js/pendulum.js',
        'js/lantern.js',
        'js/candle.js',
        'js/certificates.js',
        'js/book.js'
    ];

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.defer = true;
            script.onload = () => {
                console.log(`${src} carregado com sucesso.`);
                resolve();
            };
            script.onerror = () => {
                console.error(`Falha ao carregar ${src}.`);
                reject(new Error(`Falha ao carregar ${src}`));
            };
            document.body.appendChild(script);
        });
    }

    async function loadAllScripts() {
        for (const script of scriptsToLoad) {
            try {
                await loadScript(script);
            } catch (error) {
                console.error("Execução interrompida devido a um erro de carregamento de script.");
                return;
            }
        }
        
        if (window.animateCandle) {
            window.animateCandle();
        }
    }
    document.addEventListener('DOMContentLoaded', loadAllScripts);
})();