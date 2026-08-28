function descargarPDF() {
    // 1. Creamos un enlace invisible en la memoria del navegador
    const enlace = document.createElement('a');
    
    // 2. Le asignamos la ruta del archivo PDF real que está en tu servidor
    enlace.href = 'archivos/Ingeniero_orion_carvajal.pdf'; 
    
    // 3. El nombre con el que se va a descargar en la PC del usuario
    enlace.download = 'CV_Ingeniero_orion_carvajal.pdf'; 
    
    // 4. Simulamos el clic del usuario para activar la descarga
    document.body.appendChild(enlace);
    enlace.click();
    
    // 5. Borramos el enlace temporal
    document.body.removeChild(enlace);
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