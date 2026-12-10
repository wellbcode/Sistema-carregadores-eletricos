
(function protegerSistema() {

    let usuario = null;

    try {
        usuario = JSON.parse(
            sessionStorage.getItem('usuarioLogado') || 'null'
        );
    } catch (erro) {
        sessionStorage.removeItem('usuarioLogado');
    }

    const autenticado =
        usuario?.autenticado === true &&
        usuario.id &&
        usuario.nome &&
        usuario.tipo;

    const paginaAtual = location.pathname
        .split('/')
        .pop()
        .toLowerCase();

    const paginasProtegidas = [
        //'index.html',
        'perfis.html',
        'relatorio.html',
        'config.html',
    ];

    function exibirAlerta() {
        Swal.fire({
            icon: 'warning',
            title: 'Autenticação Necessária',
            text: 'Efetue login para iniciar uma sessão e utilizar o sistema.',
            confirmButtonText: 'Entendi',
            confirmButtonColor: '#ff6b00',
            customClass: {
                confirmButton: 'btn-autenticacao'
            },
            background: '#1e293b',
            color: '#ffffff'
        });
    }

    // =========================================
    // INDEX: IMPEDIR NAVEGAÇÃO SEM LOGIN
    // =========================================

    if (paginaAtual === 'index.html' || paginaAtual === '') {

        // Alerta de tentativa de acesso direto
        window.addEventListener('load', () => {

            if (sessionStorage.getItem('avisoAcessoNegado')) {

                sessionStorage.removeItem('avisoAcessoNegado');

                exibirAlerta();
            }

        });

        // Intercepta os cliques nos links protegidos
        document.addEventListener('click', (event) => {

            const link = event.target.closest('a[href]');

            if (!link) return;

            const destino = new URL(
                link.href,
                location.href
            ).pathname.split('/').pop().toLowerCase();

            if (
                paginasProtegidas.includes(destino) &&
                !autenticado
            ) {

                event.preventDefault();
                event.stopImmediatePropagation();

                exibirAlerta();
            }

        }, true);

        return;
    }

    // =========================================
    // BLOQUEAR ACESSO DIRETO SEM LOGIN
    // =========================================

    if (
        paginasProtegidas.includes(paginaAtual) &&
        !autenticado
    ) {

        sessionStorage.removeItem('usuarioLogado');

        // Avisa o index que deve exibir o alerta
        sessionStorage.setItem('avisoAcessoNegado', 'true');

        // Retorna imediatamente, sem mostrar alerta nesta página
        location.replace('index.html');
    }

})();
