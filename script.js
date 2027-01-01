// Mostra a data de hoje no rodapé
var hoje = new Date();
var dia = hoje.getDate();
var mes = hoje.getMonth() + 1;
var ano = hoje.getFullYear();
document.getElementById("data").innerHTML = dia + "/" + mes + "/" + ano;

// Saudação na página inicial, de acordo com a hora do dia
if (document.getElementById("saudacao")) {
    var hora = hoje.getHours();
    var saudacao;
    if (hora < 12) {
        saudacao = "Bom dia!";
    } else if (hora < 20) {
        saudacao = "Boa tarde!";
    } else {
        saudacao = "Boa noite!";
    }
    document.getElementById("saudacao").innerHTML = saudacao + " Bem-vindo ao nosso site.";
}

// Mostra o nome da imagem escolhida na galeria e destaca-a
function mostrarLegenda(foto, nome) {
    var fotos = document.getElementsByClassName("foto-galeria");
    for (var i = 0; i < fotos.length; i++) {
        fotos[i].className = "foto-galeria";
    }
    foto.className = "foto-galeria ativa";
    document.getElementById("legenda").innerHTML = nome;
}

// Mostra ou esconde a curiosidade nas páginas das maravilhas
function mostrarCuriosidade() {
    var texto = document.getElementById("curiosidade");
    if (texto.style.display == "none") {
        texto.style.display = "block";
    } else {
        texto.style.display = "none";
    }
}
