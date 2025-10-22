let usuario = 1234
let senha = 9999

let usuarioLogin = parseInt(prompt("Qual é o usuario?"))
let senhaLogin = parseInt(prompt("Qual é a senha?"))

if (usuarioLogin == usuario && senhaLogin == senha){
    window.alert("Usuario Correto!")
}else{
    window.alert("Usuario Incorreto")
}