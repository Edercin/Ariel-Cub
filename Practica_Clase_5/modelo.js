var usuario = {
    nombre: "Eder",
    rol: "Estudiante",
    saludar: function() {
        console.log("Hola soy " + this.nombre + " y soy " + this.rol);
    }
};

usuario.saludar();

usuario.usuario = 12345;

console.log(usuario);

var coche = {
    marca: "Toyota",
    modelo: "Corolla",
    encendido: false,
    arrancar: function() {
        this.encendido = true;
        console.log("El coche está encendido");
    }
};

coche.arrancar();

console.log(coche);