// DADOS
const cantina = [
  { nome: "Coxinha",       preco: 6, categoria: "salgado" },
  { nome: "Pão de queijo", preco: 4, categoria: "salgado" },
  { nome: "Suco",          preco: 7, categoria: "bebida"  },
  { nome: "Brigadeiro",    preco: 3, categoria: "doce"    },
  { nome: "Pastel",        preco: 9, categoria: "salgado" },
];

// ELEMENTOS DA PÁGINA
const lista = document.getElementById('lista');
const botaoMostrar = document.getElementById('mostrar');
const botoesFiltro = document.querySelectorAll('#filtros button');

const campoNome = document.getElementById('campo-nome');
const saudacao = document.getElementById('saudacao');
const contador = document.getElementById('contador');

// FUNÇÕES
function mostrarCantina(itens) {
  lista.textContent = ''; // LIMPA A LISTA
  
  itens.forEach((item) => {
    // Cria -> Preenche -> Adiciona
    const li = document.createElement('li'); // <li></li>
    li.textContent = `${item.nome} - R$ ${item.preco}`; // <li>Coxinha - R$ 9</li>
    if (item.preco <= 5) {
      li.classList.add("destaque");
    }
    lista.append(li);
  });
}

// EVENTOS
botaoMostrar.addEventListener('click', () => {
  mostrarCantina(cantina);
});


botoesFiltro[1].addEventListener('click', () => {
  mostrarCantina(cantina.filter((item) => item.categoria == 'salgado'))
})

botoesFiltro[2].addEventListener('click', () => {
  mostrarCantina(cantina.filter((item) => item.categoria == 'doce'))
})


campoNome.addEventListener('input', () => {
  saudacao.textContent = `Olá, ${campoNome.value}!`
  contador.textContent = `${campoNome.value.length} letras`
});






