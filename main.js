//cria funçao para validar preemchimento

function acessar(){
    let loginEmail =  document.getElementById('loginEmail').value;
    let loginSenha =  document.getElementById('loginSenha').value;
}
if(!loginEmail || !loginSenha){
    alert("Favor, preencha todos os campos")
}