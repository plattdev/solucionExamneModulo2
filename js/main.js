// Control del DOM
const form = document.getElementById("formulario");
const estadoSelect = document.getElementById("status");
const labelRating = document.getElementById("labelrating");
const pendientesNumero = document.getElementById("pendientesNumero");
const vistosNumero = document.getElementById("vistosNumero");

// Mostrar u ocultar la valoración según el estado seleccionado
estadoSelect.addEventListener("change", function () {
    const ratingInput = document.getElementById("rating");
    if (this.value === "visto") {
        ratingInput.style.display = "block";
        labelRating.style.display = "block";
    } else {
        ratingInput.style.display = "none";
        labelRating.style.display = "none";
    }
});

    let pendientes = 0;
    let vistos = 0;


// El evento de submit del formulario
// El valor de las variables de HTML lo tenemos contralado en JS
form.addEventListener("submit", function (event) {
    event.preventDefault();
    // Obtener los valores del formulario
    const title = document.getElementById("title").value;
    const status = document.getElementById("status").value;
    const platform = document.getElementById("platform").value;
    const rating = document.getElementById("rating").value;

    console.log(title, status, platform, rating);

    // Crear un objeto de ejemplo para ver una tarjeta vista
    const card = new Card(title, status, platform, rating);
    // Si el estado es 'visto', mostramos la tarjeta vista, sino mostrar la pendiente
    if (status === "visto") {
        document.getElementById("card-container").innerHTML += card.cardVisto();
    } else {
        document.getElementById("card-container").innerHTML +=
            card.cardPendiente();
    }



    // Tener dos variables, una para vistos y una para pendientes. Y que se vayan progresando en unidades de 1, cada vez que se clique un stado
    if (status === "visto") {
        vistos++;
        vistosNumero.textContent = vistos;
    } else {
        pendientes++;
        pendientesNumero.textContent = pendientes;
    }

    // Resetear el formulario
    form.reset();
});

// La clase Card para crear las tarjetas
class Card {
    constructor(title, status, platform, rating) {
        this.title = title;
        this.status = status;
        this.platform = platform;
        this.rating = rating;
    }

    // Métodos
    // card que tiene el estado Visto
    cardVisto() {
        return `
        <div class="card">
            <h1>${this.title}</h1>
            <span>${this.status}</span>
            <h3>${this.platform}</h3>
            <span>${"⭐".repeat(this.rating)}</span>
            <button class="delete-btn">Eliminar</button>
        </div>
        `;
    }

    // card que tiene el estado Pendiente
    cardPendiente() {
        return `
        <div class="card">
            <h1>${this.title}</h1>
            <span>${this.status}</span>
            <h3>${this.platform}</h3>
            <span>"Marcar vista"</span>
            <button class="delete-btn">Eliminar</button>
        </div>
        `;
    }
}
