//cria funçao para validar preemchimento

function acessar() {
    let loginEmail = document.getElementById('loginEmail').value;
    let loginSenha = document.getElementById('loginSenha').value;

    if (!loginEmail || !loginSenha) {
        alert("Favor, preencha todos os campos")
    } else {
        window.location.href = 'cadastro.html';

    }
}

//criar array

var dadosLista = [];

//fução para salvar

function salvarUser(){
    let nomeUser = document.getElementById('nomeUser').value;

    if(nomeUser){
        dadosLista.push(nomeUser);
        console.log(dadosLista);
         criaLista();
        document.getElementById('nomeUser').value = "";
    } else{
        alert("Usuário, favor preencher o compo nome")
    }
}
function criaLista(){
    let tabela = document.getElementById('tabela').innerHTML = " <tr><th>Nome Usuário</th><th>Ações</th> </tr>";

    for(let i =0 ; i <= (dadosLista.length -1); i++){

        tabela += " <tr><td>" + dadosLista[i] + "</td><td> </td></tr>";
document.getElementById('tabela').innerHTML = tabela;
    }
}