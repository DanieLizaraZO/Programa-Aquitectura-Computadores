// Particiones de memoria
let particiones = [12, 30, 8, 15, 85];

// Estado de las particiones (0 = libre, otro número = peso de la tarea)
let ocupadas = [0, 0, 0, 0, 0];

// Mostrar estado de la memoria
function mostrarMemoria() {
  let estado = "ESTADO DE LA MEMORIA:\n";
  for (let i = 0; i < particiones.length; i++) {
    if (ocupadas[i] === 0) {
      estado += "Partición " + (i+1) + " (" + particiones[i] + "): Libre\n";
    } else {
      estado += "Partición " + (i+1) + " (" + particiones[i] + "): Ocupada (Tarea " + ocupadas[i] + ") Libre: "+(particiones[i]-ocupadas[i])+"\n";
    }
  }
  alert(estado);
}

// Agregar tarea
function agregarTarea() {
  let peso = parseInt(prompt("Ingrese el peso de la tarea:"));
  let asignada = false;

  for (let i = 0; i < particiones.length; i++) {
    if (ocupadas[i] === 0 && peso <= particiones[i]) {
      ocupadas[i] = peso;
      asignada = true;
      break;
    }
  }

  if (asignada) {
    alert("Tarea agregada correctamente");
  } else {
    alert("No hay espacio disponible para esa tarea");
  }
}

// Vaciar memoria
function vaciarMemoria() {
  for (let i = 0; i < ocupadas.length; i++) {
    ocupadas[i] = 0;
  }
  alert("Toda la memoria fue liberada");
}

// Programa principal
function main() {
  alert("Simulación de memoria iniciada");

  while (true) {
    mostrarMemoria();
    let opcion = prompt("¿Qué deseas hacer?\n1. Agregar tarea\n2. Vaciar memoria\n3. Salir");

    if (opcion === "1") {
      agregarTarea();
    } else if (opcion === "2") {
      vaciarMemoria();
    } else if (opcion === "3") {
      alert("Programa terminado");
      break;
    } else {
      alert("Opción inválida");
    }
  }
}

main();
