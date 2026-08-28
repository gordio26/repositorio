// --- FUNCION DEL MODO OSCURO ---
const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
}

// --- FUNCION PARA MOSTRAR/OCULTAR TECNOLOGIAS ---
function toggleTecnologias() {
    const bloque = document.getElementById("bloque-tecnologias");
    const boton = document.getElementById("btn-tecnologias");

    // Si el bloque existe en el HTML procedemos
    if (bloque && boton) {
        if (bloque.classList.contains("oculto")) {
            bloque.classList.remove("oculto");
            boton.textContent = "Ocultar";
        } else {
            bloque.classList.add("oculto");
            boton.textContent = "Ver ";
        }
    }
}

document.addEventListener("DOMContentLoaded", function(){

    let botones = document.querySelectorAll(".copiar");

    console.log("BOTONES:", botones.length);

    botones.forEach(function(btn){

        btn.addEventListener("click", function(){

            console.log("CLICK EN:", this.dataset.texto);

            let texto = this.dataset.texto;

            let input = document.createElement("textarea");
            input.value = texto;
            document.body.appendChild(input);

            input.select();
            document.execCommand("copy");

            document.body.removeChild(input);

            alert("Copiado: " + texto);
        });

    });

});
function abrirIngenieria(evt, nombreIngenieria) {
  var i, x, enlacesPestana;
  
  // 1. Ocultar todos los bloques de contenido agregando la clase 'w3-hide'
  x = document.getElementsByClassName("contenido-ingenieria");
  for (i = 0; i < x.length; i++) {
    x[i].classList.add("w3-hide");
  }
  
  // 2. Quitar el color gris de selección (w3-light-grey) de todos los logos
  enlacesPestana = document.getElementsByClassName("pestana-link");
  for (i = 0; i < enlacesPestana.length; i++) {
    enlacesPestana[i].classList.remove("w3-light-grey");
  }
  
  // 3. Mostrar el bloque de contenido seleccionado quitándole 'w3-hide'
  document.getElementById(nombreIngenieria).classList.remove("w3-hide");
  
  // 4. Agregarle el fondo gris al logo en el que se hizo clic para notar cuál está activo
  evt.currentTarget.classList.add("w3-light-grey");
}