
    // Usamos fetch para pedir el archivo perfil.json
fetch("menu.json")
// Cuando el archivo llega, lo convertimos a un objeto con response.json()
.then(response => response.json())
// Cuando los datos estan listos, ejecutamos el siguiente bloque
.then(data => {
    console.log("Llegaron los datos con exito");

    // Mostramos la informacion del JSON en consola
   data.forEach(plato =>{
    console.log("platillo:"+ plato.platillo),("tipo:" + plato.tipo),("precio:" + plato.precio)
})

})
    // si algo sale mal (por ejemplo, no existe el archivo), mostraremos el error
    .catch(error =>{
        console.error("Error al cargar el JSON:", error);
    
});


