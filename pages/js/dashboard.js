window.onload = function() {

    const nome = localStorage.getItem("nome");
    const tipo = localStorage.getItem("tipo");


    if (!nome) {
        window.location.href = "index.html";
    }


    document.getElementById("nome").innerText = nome;
    document.getElementById("nomeUsuario").innerText = nome;
    document.getElementById("tipoUsuario").innerText = tipo;
    document.getElementById("tipoTexto").innerText = tipo;

    const iniciais = nome.substring(0, 2).toUpperCase();
    document.getElementById("iniciais").innerText = iniciais;
};


const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../index.html";
});