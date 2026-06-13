// 1 

const titulo = document.getElementById("titulo-ej1");
const btnCambiar = document.getElementById("btnCambiar");

btnCambiar.addEventListener("click", function() {
  titulo.textContent = "¡Bienvenido al DOM!";
  titulo.style.color = "navy";
});


// 2 

const cuadrado = document.getElementById("cuadrado");
const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde = document.getElementById("btnVerde");

btnRojo.addEventListener("click", function() {
  cuadrado.style.backgroundColor = "red";
});

btnAmarillo.addEventListener("click", function() {
  cuadrado.style.backgroundColor = "yellow";
});

btnVerde.addEventListener("click", function() {
  cuadrado.style.backgroundColor = "green";
});


// 3 

const inputUsuario = document.getElementById("usuario");
const inputContrasena = document.getElementById("contrasena");
const btnLogin = document.getElementById("btnLogin");
const mensajeLogin = document.getElementById("mensajeLogin");

inputUsuario.addEventListener("input", function() {
  mensajeLogin.textContent = "";
});

inputContrasena.addEventListener("input", function() {
  mensajeLogin.textContent = "";
});

btnLogin.addEventListener("click", function() {
  const usuario = inputUsuario.value.trim();
  const contrasena = inputContrasena.value.trim();

  if (usuario === "" || contrasena === "") {
    mensajeLogin.textContent = "Completá todos los campos.";
    mensajeLogin.style.color = "red";
  } else if (usuario === "admin" && contrasena === "1234") {
    mensajeLogin.textContent = "¡Bienvenido, admin!";
    mensajeLogin.style.color = "green";
  } else {
    mensajeLogin.textContent = "Credenciales incorrectas.";
    mensajeLogin.style.color = "red";
  }
});


//  4 

const inputNombre = document.getElementById("inputNombre");
const preview = document.getElementById("preview");

inputNombre.addEventListener("input", function() {
  const nombre = inputNombre.value;

  if (nombre === "") {
    preview.textContent = "Escribí tu nombre arriba.";
  } else {
    preview.textContent = "Holá, " + nombre + "!";
  }
});


// 5 

const inputInvitado = document.getElementById("inputInvitado");
const btnAgregar = document.getElementById("btnAgregar");
const listaInvitados = document.getElementById("listaInvitados");
const avisoInvitado = document.getElementById("avisoInvitado");

btnAgregar.addEventListener("click", function() {
  const nombre = inputInvitado.value.trim();

  if (nombre === "") {
    avisoInvitado.textContent = "Ingresá un nombre.";
    return;
  }

  avisoInvitado.textContent = "";

  const li = document.createElement("li");
  li.textContent = nombre;

  const btnQuitar = document.createElement("button");
  btnQuitar.textContent = "Quitar";
  btnQuitar.style.marginLeft = "8px";

  btnQuitar.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(btnQuitar);
  listaInvitados.appendChild(li);

  inputInvitado.value = "";
  inputInvitado.focus();
});


//  6 

const tarjeta = document.getElementById("tarjeta");
const btnToggle = document.getElementById("btnToggle");

btnToggle.addEventListener("click", function() {
  const estaOculta = tarjeta.classList.toggle("oculto");

  if (estaOculta) {
    btnToggle.textContent = "Mostrar";
  } else {
    btnToggle.textContent = "Ocultar";
  }
});


//  7 

const inpNombre = document.getElementById("inpNombre");
const inpProfesion = document.getElementById("inpProfesion");
const inpColor = document.getElementById("inpColor");
const btnGenerar = document.getElementById("btnGenerar");
const resultados = document.getElementById("resultados");
const avisoPerfiles = document.getElementById("avisoPerfiles");

btnGenerar.addEventListener("click", function() {
  const nombre = inpNombre.value.trim();
  const profesion = inpProfesion.value.trim();
  const color = inpColor.value;

  if (nombre === "" || profesion === "") {
    avisoPerfiles.textContent = "Completá nombre y profesión.";
    return;
  }

  avisoPerfiles.textContent = "";

  const tarjetaPerfil = document.createElement("div");
  tarjetaPerfil.className = "tarjeta-perfil";
  tarjetaPerfil.style.borderLeft = "6px solid " + color;

  const h3 = document.createElement("h3");
  h3.textContent = nombre;

  const p = document.createElement("p");
  p.textContent = profesion;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar tarjeta";
  btnEliminar.style.marginTop = "8px";

  btnEliminar.addEventListener("click", function() {
    tarjetaPerfil.remove();
  });

  tarjetaPerfil.appendChild(h3);
  tarjetaPerfil.appendChild(p);
  tarjetaPerfil.appendChild(btnEliminar);

  resultados.appendChild(tarjetaPerfil);

  inpNombre.value = "";
  inpProfesion.value = "";
});