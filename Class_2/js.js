// Seleccionamos los elementos del DOM
let nombre = document.getElementById("nombre");
let edad = document.getElementById("edad");
let telefono = document.getElementById("telefono");
let CampoMostrar = document.getElementById("mostrar");
let btnAgregar = document.getElementById("btnAgregar");
let mcp = document.getElementById("mcp");

// // Cuadros de texto
// btnAgregar.addEventListener("click", () => {
//     console.log("Nombre:", nombre.value);
//     console.log("Edad:", edad.value);
//     console.log("Teléfono:", telefono.value);

//     let tm = `
//     <div class="card my-3" style="width: 18rem;">
//       <ul class="list-group list-group-flush">
//         <li class="list-group-item"><b>Nombre:</b> ${nombre.value}</li>
//         <li class="list-group-item"><b>Edad:</b> ${edad.value}</li>
//         <li class="list-group-item"><b>Teléfono:</b> ${telefono.value}</li>
//       </ul>
//     </div>
//     `;

//     // Mostramos la tarjeta
//     CampoMostrar.innerHTML = tm;

//     // Limpiar inputs
//     nombre.value = "";
//     edad.value = "";
//     telefono.value = "";
//     nombre.focus();
// });

// Tablas 

btnAgregar.addEventListener("click", () => {
    console.log("Nombre:", nombre.value);
    console.log("Edad:", edad.value);
    console.log("Teléfono:", telefono.value);
    console.log("Mcp:", mcp.value);
    let tabla = `

<table class="table table-striped table-dark">
  <thead>
    <tr>
      <th scope="col">Nombre</th>
      <th scope="col">Edad</th>
      <th scope="col">Teléfono</th>
      <th scope="col">Mcp</th>
    </tr>
  </thead>
  <tbody>
    <tr>

    <td>${nombre.value}</td>
        <td>${edad.value}</td>
        <td>${telefono.value}</td>
        <td>${mcp.value}</td>
    <tr>
        <td colspan="4" class="text-center">
            <button class="btn btn-danger" onclick="this.closest('tr').remove();">Eliminar</button>
        </td>   
  </tbody>
</table>
    `;

    CampoMostrar.innerHTML = tabla;

    nombre.value = "";
    edad.value = "";
    telefono.value = "";
    mcp.value = "";
    nombre.focus();
});
