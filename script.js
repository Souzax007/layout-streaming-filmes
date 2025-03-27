let currentSlide = 0;
const slides = document.querySelectorAll('.carousel img');

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
}

function updateCarousel() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.transform = `translateX(-${currentSlide * 100}%)`;
    }
}

document.getElementById("search-input").addEventListener("input", function () {
    const query = this.value;
    const suggestions = document.getElementById("suggestions-list");
    
    if (query.length > 0) {
        suggestions.style.display = "block";
        // Simulação de sugestões
        suggestions.innerHTML = `
            <li>${query} 1</li>
            <li>${query} 2</li>
            <li>${query} 3</li>
        `;
    } else {
        suggestions.style.display = "none";
    }
});

// Função de paginação
let itemsPerPage = 10;
const gridContainer = document.querySelector('.grid-container');
let items = gridContainer ? gridContainer.children : [];
let currentPage = 1;

// Função para mostrar os itens de acordo com a página
function showPage(page) {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    // Esconde todos os itens
    Array.from(items).forEach((item, index) => {
        if (index >= startIndex && index < endIndex) {
            item.style.display = 'block'; // Exibe os itens da página atual
        } else {
            item.style.display = 'none'; // Esconde os itens não pertencentes à página atual
        }
    });
    
    // Atualiza a numeração da página
    document.querySelectorAll('.page-number').forEach(link => {
        link.classList.remove('active');
        if (parseInt(link.getAttribute('data-page')) === page) {
            link.classList.add('active'); // Adiciona uma classe para destacar a página atual
        }
    });
    
    // Atualiza a visibilidade dos botões de navegação
    document.querySelector('.prev').style.display = (page > 1) ? 'inline' : 'none';
    document.querySelector('.next').style.display = (page < Math.ceil(items.length / itemsPerPage)) ? 'inline' : 'none';
}

// Navegação para a página seguinte
document.querySelector('.next').addEventListener('click', () => {
    if (currentPage * itemsPerPage < items.length) {
        currentPage++;
        showPage(currentPage);
    }
});

// Navegação para a página anterior
document.querySelector('.prev').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
});

// Eventos de clique nas páginas específicas
document.querySelectorAll('.page-number').forEach(pageLink => {
    pageLink.addEventListener('click', (e) => {
        e.preventDefault();
        currentPage = parseInt(pageLink.getAttribute('data-page'));
        showPage(currentPage);
    });
});

// Função para atualizar a lista de itens e páginas quando há mudança
function updatePagination() {
    items = gridContainer ? gridContainer.children : [];
    showPage(currentPage);
}

// Inicializa a exibição da página 1
updatePagination();






function ajustarTamanhoDinamico() {

    var alturaTela = screen.height; // Obtém a altura total da tela
    var alturaCabecalho = 160; // Ajuste o valor conforme o tamanho do cabeçalho (em pixels)

    // Subtraímos a altura do cabeçalho da altura da tela
    var alturaDisponivel = alturaTela - alturaCabecalho;
      
    //id grid 1
    var grid1 = document.getElementById("grid1");
    grid1.style.height = alturaDisponivel + "px";

    // Ajusta a altura do iframe
    var iframe = document.getElementById("nmsc_iframe_GA_index_4");
    if (iframe) {
        iframe.style.height = alturaDisponivel + 100 + "px";
       
    }

}

window.addEventListener("resize", ajustarTamanhoDinamico);

