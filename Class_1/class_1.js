// 1. Variables
let nombre = "Santiago";
const edad = 22;
var activo = true;
console.log(nombre, edad, activo);

// 2. Condiciones
let nota = 85;
if (nota >= 90) {
    console.log("Excelente");
} else if (nota >= 70) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}

// 3. Bucles
for (let i = 0; i < 5; i++) {
    console.log("Número:", i);
}
let frutas = ["Manzana", "Banana", "Pera"];
frutas.forEach(function(fruta) {
    console.log(fruta);
});

// 4. Funciones
function saludar(nombre) {
    return `Hola, ${nombre}!`;
}
console.log(saludar("Santiago"));
const sumar = (a, b) => a + b;
console.log(sumar(5, 3));

// 5. Objetos
let persona = {
    nombre: "Santiago",
    edad: 22,
    saludar: function() {
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años`);
    }
};
persona.saludar();

// 6. DOM
document.getElementById("titulo").innerText = "Nuevo título";
document.getElementById("titulo").style.color = "red";

// 7. Eventos
document.getElementById("boton").addEventListener("click", function() {
    alert("¡Botón presionado!");
});
