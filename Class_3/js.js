let CampoMostrar = document.getElementById("mostrar");
let btnAgregar = document.getElementById("btnAgregar");
let nombre = document.getElementById("nombre");
let asignacion = document.getElementById("asignacion");
let estado = document.getElementById("estado");

btnAgregar.addEventListener("click", () => {

  let card = `
    <div class="card m-2" style="width: 20rem;">
      <div class="card-body">
        <h7 class="card-title">${nombre.value}</h7>
        <h6 class="card-title">${asignacion.value}</h6>
        <h5 class="card-title">${Fecha.value}</h5>
        <p class="card-text"><strong>Estado:</strong> ${estado.value}</p>
        <button class="btn btn-danger btn-sm" onclick="Eliminar(this)">Eliminar</button>
        <button class="btn btn-warning btn-sm" onclick="Editar(this,'${nombre.value}','${asignacion.value}','${estado.value}')">Editar</button>
        <button class="btn btn-success btn-sm" onclick="Completar(this)">Completar</button>
      </div>
    </div>
  `;

  CampoMostrar.innerHTML += card;
});


// Eliminar card
function Eliminar(e) {
  e.parentElement.parentElement.remove();
}

// Editar card
function Editar(e, nom, asig, est) {
  nombre.value = nom;
  asignacion.value = asig;
  estado.value = est;
  Eliminar(e); 
}

// completar card 
function Completar(e) {
  let complete = e.closest('div');
  let btn_eliminar = complete.querySelector('.btn-danger');
  let btn_editar = complete.querySelector('.btn-warning');

btn_eliminar.style.display = 'none';
btn_editar.style.display = 'none';
complete.style.backgroundColor = '#d4edda'; 
} 

