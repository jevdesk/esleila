const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

// Parámetros de las estrellas
const numStars = 400; // Número total de estrellas
const starSpeed = 0.5; // Velocidad de movimiento de las estrellas (ajustar para más rápido o más lento)

// Array para almacenar las estrellas
let stars = [];

// Clase para las estrellas
class Star {
    constructor(x, y, radius, brightness) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.brightness = brightness; // Brillo de la estrella
        this.speed = Math.random() * starSpeed + 0.1; // Velocidad aleatoria de cada estrella
    }

    update() {
        this.y += this.speed; // Mover la estrella hacia abajo
        if (this.y > canvas.height) {
            this.y = 0; // Reiniciar la posición al llegar al fondo
            this.x = Math.random() * canvas.width; // Nueva posición horizontal aleatoria
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.brightness})`; // Usar el brillo para la opacidad
        ctx.fill();
        ctx.closePath();
    }
}

// Generar estrellas
function generateStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 1 + 1; // Tamaño entre 1 y 3 píxeles
        const brightness = Math.random() * 0.5 + 0.5; // Brillo entre 0.5 y 1 (más brillante)
        stars.push(new Star(x, y, radius, brightness));
    }
}

// Ajustar el tamaño del canvas y regenerar estrellas al cambiar el tamaño de la ventana
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    generateStars();
}

// Llamar a la función para ajustar el tamaño del canvas y generar estrellas inicialmente
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Animación de fondo
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animate);
}

animate();
