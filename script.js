function mostrarDetalhes(titulo, texto) {
    const painel = document.getElementById('painel-detalhes');
    const elementoTitulo = document.getElementById('detalhe-titulo');
    const elementoTexto = document.getElementById('detalhe-texto');

    // Remove a classe de estado neutro/escondido
    painel.classList.remove('escondido');

    // Atualiza o conteúdo dinamicamente
    elementoTitulo.innerText = titulo;
    elementoTexto.innerText = texto;
}
