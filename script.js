let curso = {
  nombre: "curso A",
  estudiantes: [],

  // Crear
  agregarEstudiante(nombre, nota) {
    let estudiante = { 
      id: this.estudiantes.length + 1, 
      nombre, 
      nota: parseFloat(nota) 
    };
    this.estudiantes.push(estudiante);
    this.mostrarEstudiantes();
    return estudiante;
  },

  // Leer
  mostrarEstudiantes() {
    let lista = document.getElementById("listaEstudiantes");
    lista.innerHTML = "";

    this.estudiantes.forEach(est => {
      let li = document.createElement("li");
      li.innerHTML = `
        <span>ID: ${est.id} | ${est.nombre} - Nota: ${est.nota}</span>
        <div class="actions">
          <button class="edit" onclick="editarEstudiante(${est.id})">Editar</button>
          <button class="delete" onclick="eliminarEstudiante(${est.id})">Eliminar</button>
        </div>
      `;
      lista.appendChild(li);
    });

    document.getElementById("promedio").innerText =
      "Promedio del curso: " + this.calcularPromedio();
  },

  // Actualizar
  actualizarEstudiante(id, nuevoNombre, nuevaNota) {
    let estudiante = this.estudiantes.find(est => est.id === id);
    if (estudiante) {
      estudiante.nombre = nuevoNombre ?? estudiante.nombre;
      estudiante.nota = nuevaNota ? parseFloat(nuevaNota) : estudiante.nota;
      this.mostrarEstudiantes();
    }
  },

  // Eliminar (CORREGIDO)
  eliminarEstudiante(id) {
    let index = this.estudiantes.findIndex(est => est.id === id);
    if (index !== -1) {
      this.estudiantes.splice(index, 1);
      // Reasignar IDs después de eliminar
      this.estudiantes.forEach((est, idx) => {
        est.id = idx + 1;
      });
      this.mostrarEstudiantes();
    }
  },

  // Promedio
  calcularPromedio() {
    if (this.estudiantes.length === 0) return "-";
    let suma = this.estudiantes.reduce((acc, est) => acc + est.nota, 0);
    return (suma / this.estudiantes.length).toFixed(2);
  }
};

// Eventos
document.getElementById("formEstudiante").addEventListener("submit", function(e) {
  e.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let nota = document.getElementById("nota").value;

  curso.agregarEstudiante(nombre, nota);

  document.getElementById("nombre").value = "";
  document.getElementById("nota").value = "";
});

// Funciones auxiliares para botones
function eliminarEstudiante(id) {
  curso.eliminarEstudiante(id);
}

function editarEstudiante(id) {
  let nuevoNombre = prompt("Nuevo nombre:");
  let nuevaNota = prompt("Nueva nota:");
  curso.actualizarEstudiante(id, nuevoNombre, nuevaNota);
}
