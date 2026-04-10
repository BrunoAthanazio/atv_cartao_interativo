const nome_input = document.getElementById('nome-input');
const cartao_nome = document.getElementById('cartao-nome');
const cartao = document.getElementById('cartao');
const btn_azul = document.getElementById('btn-azul');
const btn_verde = document.getElementById('btn-verde');
const btn_fonte = document.getElementById('btn-fonte');
const imagem_select = document.getElementById('imagem-select');
const cartao_img = document.getElementById('cartao-img');
const habilidade_input = document.getElementById('habilidade-input');
const btn_adicionar = document.getElementById('btn-adicionar');
const lista_habilidades = document.getElementById('lista-habilidades');

// mudar nome do cartão com o input em tempo real
function mudar_nome(){
    cartao_nome.textContent = nome_input.value;
}
nome_input.addEventListener('input', mudar_nome);


// mudar cor de fundo ao clicar nos botões
function fundo_verde(){
    cartao.classList.remove('fundo-azul');
    cartao.classList.add('fundo-verde');
}

function fundo_azul(){
    cartao.classList.remove('fundo-verde');
    cartao.classList.add('fundo-azul');
}

btn_azul.addEventListener('click', fundo_azul);
btn_verde.addEventListener('click', fundo_verde);


// mudar o estilo da fonte do cartão
function mudar_fonte(){
    cartao.classList.toggle('fonte-alternativa');
}
btn_fonte.addEventListener('click', mudar_fonte);


// mudar o ícone do cartão 
function mudar_icone(){
    cartao_img.src = imagem_select.value;
}
imagem_select.addEventListener('change', mudar_icone);


// adicionar hbilidades
function adicionar_habilidade(){
    const nova_habilidade = document.createElement('li');
    nova_habilidade.textContent = habilidade_input.value;
    lista_habilidades.appendChild(nova_habilidade);
    habilidade_input.value = '';
}

btn_adicionar.addEventListener('click', adicionar_habilidade);