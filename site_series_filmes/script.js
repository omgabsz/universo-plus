// Variáveis para login/cadastro
let usuarios = [];

// Função para abrir tela de cadastro
function abrirCadastro() {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('cadastro-container').style.display = 'block';
}

// Função para abrir tela de login
function abrirLogin() {
    document.getElementById('login-container').style.display = 'block';
    document.getElementById('cadastro-container').style.display = 'none';
}

// Função de cadastro
function cadastrar() {
    const usuario = document.getElementById('cadastro-usuario').value;
    const senha = document.getElementById('cadastro-senha').value;
    usuarios.push({usuario, senha});
    alert("Cadastro realizado com sucesso!");
    abrirLogin();
}

// Função de login
function login() {
    const usuario = document.getElementById('login-usuario').value;
    const senha = document.getElementById('login-senha').value;
    const user = usuarios.find(u => u.usuario === usuario && u.senha === senha);
    if(user) {
        alert("Login bem-sucedido!");
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// Função de atualizar hora
function atualizarHora() {
    const hora = new Date();
    const horaFormatada = hora.toLocaleString();
    document.querySelectorAll('#hora-atual').forEach(el => el.textContent = horaFormatada);
    setTimeout(atualizarHora, 1000);
}

// Função de pesquisar recomendações
function pesquisarRecomendacao() {
    const filtro = document.getElementById('pesquisa').value.toLowerCase();
    const cards = document.querySelectorAll('.cards-container .card');
    cards.forEach(card => {
        const titulo = card.querySelector('h2').textContent.toLowerCase();
        card.style.display = titulo.includes(filtro) ? 'block' : 'none';
    });
}

// Avaliações
let avaliacoes = [];

// Carregar avaliações iniciais
function carregarAvaliacoes() {
    const tabela = document.getElementById('tabela-avaliacoes').querySelector('tbody');
    tabela.innerHTML = '';
    avaliacoes.forEach(av => {
        const row = tabela.insertRow();
        row.insertCell().textContent = av.serie;
        row.insertCell().textContent = av.data;
        row.insertCell().textContent = av.estrelas;
        row.insertCell().textContent = av.nota;
        row.insertCell().textContent = av.usuario;
    });
}

// Adicionar avaliação
function adicionarAvaliacao() {
    const serie = document.getElementById('serie').value;
    const data = document.getElementById('data-assistiu').value;
    const nota = document.getElementById('nota').value;
    const usuario = prompt("Digite seu nome:");
    const estrelas = document.querySelector('input[name="rating"]:checked') ? 
        document.querySelector('input[name="rating"]:checked').value : 0;
    avaliacoes.push({serie, data, nota, usuario, estrelas});
    carregarAvaliacoes();
    alert("Avaliação adicionada com sucesso!");
}
