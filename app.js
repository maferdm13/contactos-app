// MOSTRAR CONTACTOS (GET)
function mostrarContactos() {
    fetch("http://localhost:3000/contactos")
        .then((response) => response.json())
        .then((data) => {
            const tbody = document.getElementById("tablaContactos");
            tbody.innerHTML = "";

            data.data.forEach((contacto) => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
                    <td>${contacto.id}</td>
                    <td>${contacto.nombre}</td>
                    <td>${contacto.telefono}</td>
                    <td>
                        <button class="btn btn-sm btn-danger delete-btn">Eliminar</button>
                    </td>
                `;

                // Evento para eliminar
                tr.querySelector(".delete-btn").addEventListener("click", () => {
                    if (confirm("Estas seguro de eliminar este contacto?")) {
                        eliminarContacto(contacto.id);
                    }
                });

                tbody.appendChild(tr);
            });
        })
        .catch((error) => {
            console.error("Error al obtener contactos:", error);
        });
}

// AGREGAR CONTACTO (POST)
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;

    fetch("http://localhost:3000/contactos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            nombre: nombre,
            telefono: telefono,
        }),
    })
        .then((response) => response.json())
        .then((data) => {
            form.reset();
            mostrarContactos();
            alert("Contacto agregado correctamente");
        })
        .catch((error) => {
            console.error("Error al agregar contacto:", error);
        });
});

// ELIMINAR CONTACTO (DELETE)
function eliminarContacto(id) {
    fetch(`http://localhost:3000/contactos/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((response) => response.json())
        .then((data) => {
            alert(data.message);
            mostrarContactos();
        })
        .catch((error) => {
            console.error("Error al eliminar contacto:", error);
        });
}

// CARGAR AL INICIO
mostrarContactos();