var tareas = ["Estudiar JS", "Hacer ejercicio"];

tareas.push("Comprar comida");

console.log("Lista actual: " + tareas);

var ultimo = tareas.slice(0, -1);

console.log("Eliminado: " + ultimo);

console.log("Primer elemento: " + tareas[0]);

//4to ejercicio
var numeros = [];

for (var i = 0; i < 10; i++) {
    numeros.push(Math.floor(Math.random() * 100));
}

var suma = 0;

for (var i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

console.log("Números: " + numeros);
console.log("Suma total: " + suma);