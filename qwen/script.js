// Função para gerar imagens aleatórias no carrossel de cada seção
function randomizeCarousels() {
    const sections = ['games', 'galeria', 'timao', 'trabalho', 'download', 'links', 'adm', 'contato'];
    
    sections.forEach(section => {
        const imgElement = document.querySelector(`#carousel-${section} .carousel-img`);
        if (imgElement) {
            // Gera um seed aleatório para garantir que a imagem mude a cada visualização
            const randomSeed = Math.floor(Math.random() * 10000);
            // Usando picsum.photos com seed aleatório e dimensões 800x400
            imgElement.src = `https://picsum.photos/seed/${section}${randomSeed}/800/400`;
        }
    });
}

// Função de verificação de senha da seção ADM
function checkAdmPassword() {
    const input = document.getElementById('admPassword').value;
    if (input === '2103') {
        document.getElementById('adm-content').style.display = 'block';
        document.getElementById('adm-login').style.display = 'none';
    } else {
        alert('Senha incorreta! Tente novamente.');
        document.getElementById('admPassword').value = '';
    }
}

// Inicializa os carrosséis aleatórios ao carregar a página
document.addEventListener('DOMContentLoaded', randomizeCarousels);

// Previne o envio real do formulário de contato (apenas demonstração)
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! (Simulação)');
    this.reset();
});