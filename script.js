
const abrirMenu = document.getElementById("abrirMenu");
const fecharMenu = document.getElementById("fecharMenu");

const menuLateral = document.getElementById("menuLateral");
const overlay = document.getElementById("overlay");

// Abrir menu
abrirMenu.addEventListener("click", function() {

    menuLateral.classList.add("ativo");
    overlay.classList.add("ativo");

});

// Fechar menu
fecharMenu.addEventListener("click", function() {

    menuLateral.classList.remove("ativo");
    overlay.classList.remove("ativo");

});

// Fechar clicando fora
overlay.addEventListener("click", function() {

    menuLateral.classList.remove("ativo");
    overlay.classList.remove("ativo");

});

// Fechar ao clicar em um link
const links = menuLateral.querySelectorAll("a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menuLateral.classList.remove("ativo");
        overlay.classList.remove("ativo");

    });

});
