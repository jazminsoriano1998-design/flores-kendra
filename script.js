const canvas = document.getElementById('canvasFlor');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let tiempo = 0;
const luciernagas = [];
const mariposas = []; // Nueva lista para las mariposas

// --- Configuración (Un poco más compleja) ---
const CONFIG = {
    nombre: "PARA KENDRA",
    cantidadLuciernagas: 120,
    cantidadMariposas: 4, // Cuántas mariposas quieres
    colorOro: "#FFD700",
    colorSombra: "#B8860B",
    colorFondo: "#020202"
};

// --- Clase Luciérnaga (Fondo parpadeante) ---
class Luciernaga {
    constructor() {
        this.reubicar();
    }
    reubicar() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radio = Math.random() * 2;
        this.velocidad = Math.random() * 0.4 + 0.1;
        this.brillo = Math.random();
    }
    actualizar() {
        this.y -= this.velocidad;
        if (this.y < 0) this.y = canvas.height;
        this.brillo = 0.5 + Math.sin(tiempo + this.x) * 0.5;
    }
    dibujar() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 200, ${this.brillo})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "yellow";
        ctx.fill();
        ctx.restore();
    }
}

// --- NUEVA CLASE: Mariposa Dorada Animada ---
class Mariposa {
    constructor(cx, cy) {
        this.cx = cx; // Centro de la órbita (el ramo)
        this.cy = cy;
        this.reubicar();
    }
    reubicar() {
        // Órbita elíptica aleatoria
        this.anguloOrbit = Math.random() * Math.PI * 2;
        this.radioX = 150 + Math.random() * 100; // Radio horizontal
        this.radioY = 80 + Math.random() * 50;   // Radio vertical
        this.velocidadOrbit = 0.005 + Math.random() * 0.01;
        
        // Propiedades del aleteo
        this.frecuenciaAleteo = 5 + Math.random() * 10; // Velocidad del ala
        this.tamaño = 15 + Math.random() * 10;
        
        // Posición actual
        this.x = 0;
        this.y = 0;
    }
    actualizar() {
        this.anguloOrbit += this.velocidadOrbit;
        
        // Movimiento elíptico alrededor del ramo
        this.x = this.cx + Math.cos(this.anguloOrbit) * this.radioX;
        this.y = this.cy + Math.sin(this.anguloOrbit) * this.radioY;
        
        // Variación de altura extra (vuelo errático suave)
        this.y += Math.sin(this.anguloOrbit * 2) * 20;
    }
    dibujar() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Rotar para que la mariposa "mire" hacia donde vuela
        ctx.rotate(this.anguloOrbit + Math.PI / 2);

        // Efecto de Brillo Dorado (Glow)
        ctx.shadowBlur = 15;
        ctx.shadowColor = CONFIG.colorOro;
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = CONFIG.colorOro;
        ctx.fillStyle = "rgba(255, 215, 0, 0.2)"; // Relleno translúcido

        // --- Animación de Aleteo (El truco matemático) ---
        // Usamos Math.sin para encoger/estirar las alas horizontalmente
        const aleteoFactor = 0.2 + Math.abs(Math.sin(tiempo * this.frecuenciaAleteo)) * 0.8;
        
        // Ala Izquierda
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.tamaño * aleteoFactor, -this.tamaño, -this.tamaño * 1.5 * aleteoFactor, -this.tamaño * 0.5, 0, 0);
        ctx.fill(); ctx.stroke();
        
        // Ala Derecha
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(this.tamaño * aleteoFactor, -this.tamaño, this.tamaño * 1.5 * aleteoFactor, -this.tamaño * 0.5, 0, 0);
        ctx.fill(); ctx.stroke();

        // Cuerpo (Eje central)
        ctx.beginPath();
        ctx.ellipse(0, -this.tamaño/2, 2, this.tamaño/2, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#3e2723"; // Marrón cuerpo
        ctx.fill();

        ctx.restore();
    }
}

// --- Inicializar Objetos ---
const cxRamo = canvas.width / 2;
const cyRamo = canvas.height / 2 + 50;

for(let i=0; i<CONFIG.cantidadLuciernagas; i++) luciernagas.push(new Luciernaga());
for(let i=0; i<CONFIG.cantidadMariposas; i++) mariposas.push(new Mariposa(cxRamo, cyRamo));

// --- Dibujar el Nombre (Sin cambios) ---
function dibujarNombre() {
    ctx.save();
    ctx.font = "bold 52px 'Georgia', serif";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "rgba(255,255,255,0.8)";
    ctx.fillText(CONFIG.nombre, canvas.width / 2, 90);
    ctx.restore();
}

// --- Dibujar la Rosa (Sin cambios, es perfecta así) ---
function dibujarRosaRealista(x, y, radio) {
    ctx.save();
    ctx.translate(x, y);
    
    const capas = 6;
    const petalosPorCapa = 8;

    for (let i = capas; i > 0; i--) {
        const radioCapa = (i / capas) * radio;
        const opacidad = 0.4 + (i / capas) * 0.6;

        for (let j = 0; j < petalosPorCapa; j++) {
            const angulo = (j / petalosPorCapa) * Math.PI * 2 + (i * 0.5);
            
            ctx.save();
            ctx.rotate(angulo + Math.sin(tiempo * 0.5 + i) * 0.05);

            const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, radioCapa);
            grd.addColorStop(0, CONFIG.colorSombra);
            grd.addColorStop(1, CONFIG.colorOro);

            ctx.fillStyle = grd;
            ctx.globalAlpha = opacidad;

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-radioCapa, -radioCapa/2, -radioCapa, -radioCapa*1.5, 0, -radioCapa);
            ctx.bezierCurveTo(radioCapa, -radioCapa*1.5, radioCapa, -radioCapa/2, 0, 0);
            ctx.fill();
            
            ctx.strokeStyle = "rgba(255,255,255,0.05)";
            ctx.stroke();
            ctx.restore();
        }
    }

    ctx.beginPath();
    ctx.arc(0, 0, radio * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "white";
    ctx.fill();
    ctx.restore();
}

// --- Bucle de Animación ---
function animar() {
    // Fondo negro absoluto
    ctx.fillStyle = CONFIG.colorFondo;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 1. Luciérnagas (Fondo)
    luciernagas.forEach(l => { l.actualizar(); l.dibujar(); });
    
    // 2. Nombre (Arriba)
    dibujarNombre();

    // 3. Ramo de Rosas (Centro)
    dibujarRosaRealista(cxRamo, cyRamo, 65); // Centro un poco más grande
    for(let i=0; i<6; i++) {
        const a = (i/6) * Math.PI * 2 + tiempo * 0.05;
        // Oscilación suave del pomo de flores
        const osc = Math.sin(tiempo * 0.5 + i) * 5;
        dibujarRosaRealista(cxRamo + Math.cos(a)*95 + osc, cyRamo + Math.sin(a)*95, 55);
    }

    // 4. Mariposas (Por encima de las flores)
    mariposas.forEach(m => { m.actualizar(); m.dibujar(); });

    tiempo += 0.02; // Velocidad general de la animación
    requestAnimationFrame(animar);
}

// Manejo de redimensionado (Para que no se corte al cambiar el tamaño de ventana)
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Reubicar el centro del ramo
    const newCx = canvas.width / 2;
    const newCy = canvas.height / 2 + 50;
    luciernagas.length = 0; // Reiniciar luciérnagas
    for(let i=0; i<CONFIG.cantidadLuciernagas; i++) luciernagas.push(new Luciernaga());
    mariposas.length = 0; // Reiniciar mariposas con el nuevo centro
    for(let i=0; i<CONFIG.cantidadMariposas; i++) mariposas.push(new Mariposa(newCx, newCy));
});

animar();