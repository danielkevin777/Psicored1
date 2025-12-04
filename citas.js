document.getElementById("citaForm").addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const fecha = document.getElementById("fecha").value;
    const especialista = document.getElementById("especialista").value;

    alert(`¡Cita registrada exitosamente!\n\nNombre: ${nombre}\nFecha: ${fecha}\nEspecialista: ${especialista}`);
});
