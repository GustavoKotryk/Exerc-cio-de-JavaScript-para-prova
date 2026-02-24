const botaoTema = document.getElementById('themeToggle')
const body = document.body;

const temaSalvo = localStorage.getItem('tema');
console.log('Tema salvo: ', temaSalvo);

if(temaSalvo){
    body.setAttribute('data-theme', temaSalvo);
}

function trocarTema(){
    const temaAtual = body.getAttribute('data-theme');
    console.log('Tema atual: ', temaAtual);

    botaoTema.textContent = temaAtual ==='dark' ? '☀️' : '🌙';

    if(!temaAtual || temaAtual ==='light'){
    body.setAttribute('data-theme', 'dark');
    botaoTema.textContent='☀️';
    localStorage.setItem('tema', 'dark');
} else{
    body.setAttribute('data-theme', 'light');
        botaoTema.textContent='🌙';
        localStorage.setItem('tema', 'light');
}
}



botaoTema.addEventListener('click', trocarTema);

///////////////////////////////////////////

const formulario = document.getElementById('formMatricula');

function validarNome(){
    const campoNome = document.getElementById('nome');
    const erroNome = document.getElementById('error-nome');

    if(campoNome.value.trim()===''){
        campoNome.classList.add('error');
        erroNome.textContent = 'Por favor informe seu nome completo.';
        erroNome.classList.add('visible');
        return false;
    } else{
        campoNome.classList.remove('error');
        erroNome.classList.remove('visible');
        return true;
    }
}

formulario.addEventListener('submit', function(event){
    event.preventDefault();
    console.log('Formulario não enviou.')

    const nomeValido = validarNome();
    console.log('Nome valido? ', nomeValido);
});

///////////////////////////////////////////////

const botaoConverter = document.getElementById('converterMoeda');

botaoConverter.addEventListener('click', function(){
    const origem = document.getElementById('moedaOrigem').value;
    const destino = document.getElementById('moedaDestino').value;
    const valor = document.getElementById('valorCurso').value;
    
    console.log('Convertendo:', origem, '→', destino, '| Valor:', valor);

    if(origem === destino){
        alert('Escolha moedas diferentes');
        return;
    }
    if (!valor || valor <= 0){
        alert('Digite um valor válido!');
        return;
    }

    const url = `https://economia.awesomeapi.com.br/last/${origem}-${destino}`;
    console.log('URL:', url);

    fetch(url)
    .then(response => response.json())
    .then(data =>{
        const cotacao = data[origem + destino].bid;

        const convertido = valor * cotacao;

        document.getElementById('textoConversao').innerText = 
            `${valor} ${origem} = ${convertido.toFixed(2)} ${destino}`;
        
        document.getElementById('resultadoCambio').style.display = 'block';
    })
    .catch(error =>{
        console.log('Erro: ', error);
    })

})