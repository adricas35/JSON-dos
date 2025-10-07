const btnCargar= document.getElementById("boton");

btnCargar.addEventListener("click", ()=>{
       
fetch("menu.json")

.then(response => response.json())

.then(data => {
    console.log("Llegaron los datos con exito");


   data.forEach(plato =>{
    console.log("platillo:"+ plato.platillo + "\n" + " tipo: " + plato.tipo + "\n" + " precio: " + plato.precio)
})

})
   
    .catch(error =>{
        console.error("Error al cargar el JSON:", error);
    
});
})