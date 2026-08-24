/* =====================================================
   INVITACIÓN DE CONFIRMACIÓN — SANTIX
   script.js
===================================================== */


/* =====================================================
   1. SOBRE — CONFIRMACIÓN 1
===================================================== */

const sobre = document.getElementById("sobre");
const textoAbrir = document.getElementById("textoAbrir");

if (sobre) {

    let abriendo = false;

    sobre.addEventListener("click", () => {

        if (abriendo) return;

        abriendo = true;

        // Abrir sobre
        sobre.classList.add("abierto");

        // Cambiar texto
        if (textoAbrir) {
            textoAbrir.textContent =
                "Abriendo tu invitación...";
        }

        // Ir a la segunda página
        setTimeout(() => {

            window.location.href =
                "confirmacion2.html";

        }, 1800);

    });
}



/* =====================================================
   2. ANIMACIÓN DE ENTRADA
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const heroContenido =
        document.querySelector(".hero-contenido");

    if (heroContenido) {

        heroContenido.classList.add(
            "entrada-animada"
        );

    }

});



/* =====================================================
   3. CUENTA REGRESIVA
===================================================== */

/*
   Fecha:

   5 de septiembre de 2026
   2:30 PM

   Septiembre = 8
   porque JavaScript empieza
   los meses desde 0.
*/

const fechaEvento = new Date(
    2026,
    8,
    5,
    14,
    30,
    0
);


const elementoDias =
    document.getElementById("dias");

const elementoHoras =
    document.getElementById("horas");

const elementoMinutos =
    document.getElementById("minutos");

const elementoSegundos =
    document.getElementById("segundos");



function formato(numero) {

    return String(numero).padStart(2, "0");

}



function actualizarContador() {

    const ahora = new Date();

    const diferencia =
        fechaEvento.getTime() -
        ahora.getTime();


    // Si ya llegó el evento

    if (diferencia <= 0) {

        if (elementoDias)
            elementoDias.textContent = "00";

        if (elementoHoras)
            elementoHoras.textContent = "00";

        if (elementoMinutos)
            elementoMinutos.textContent = "00";

        if (elementoSegundos)
            elementoSegundos.textContent = "00";

        return;
    }


    // Días

    const dias =
        Math.floor(
            diferencia /
            (1000 * 60 * 60 * 24)
        );


    // Horas

    const horas =
        Math.floor(
            (diferencia /
            (1000 * 60 * 60)) % 24
        );


    // Minutos

    const minutos =
        Math.floor(
            (diferencia /
            (1000 * 60)) % 60
        );


    // Segundos

    const segundos =
        Math.floor(
            (diferencia / 1000) % 60
        );


    // Mostrar

    if (elementoDias)
        elementoDias.textContent =
            formato(dias);

    if (elementoHoras)
        elementoHoras.textContent =
            formato(horas);

    if (elementoMinutos)
        elementoMinutos.textContent =
            formato(minutos);

    if (elementoSegundos)
        elementoSegundos.textContent =
            formato(segundos);

}


// Ejecutar inmediatamente

actualizarContador();


// Actualizar cada segundo

setInterval(
    actualizarContador,
    1000
);



/* =====================================================
   4. ANIMACIONES AL HACER SCROLL
===================================================== */

const elementosAnimados =
    document.querySelectorAll(
        ".seccion, .contador-seccion, .foto, .info-card"
    );


if (elementosAnimados.length > 0) {

    const observador =
        new IntersectionObserver(

            (entradas) => {

                entradas.forEach(
                    (entrada) => {

                        if (
                            entrada.isIntersecting
                        ) {

                            entrada.target.classList.add(
                                "visible"
                            );

                            observador.unobserve(
                                entrada.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.15
            }

        );


    elementosAnimados.forEach(
        (elemento) => {

            elemento.classList.add(
                "animar-scroll"
            );

            observador.observe(
                elemento
            );

        }
    );

}



/* =====================================================
   5. PARTÍCULAS AZULES
===================================================== */

function crearParticula() {

    const particula =
        document.createElement("span");


    particula.classList.add(
        "particula"
    );


    // Posición aleatoria

    particula.style.left =
        Math.random() * 100 + "%";


    particula.style.top =
        Math.random() * 100 + "%";


    // Tamaño aleatorio

    const tamaño =
        Math.random() * 3 + 1;


    particula.style.width =
        tamaño + "px";


    particula.style.height =
        tamaño + "px";


    // Duración aleatoria

    particula.style.animationDuration =
        Math.random() * 5 + 4 + "s";


    // Retraso aleatorio

    particula.style.animationDelay =
        Math.random() * 4 + "s";


    document.body.appendChild(
        particula
    );


    // Eliminar después

    setTimeout(() => {

        particula.remove();

    }, 10000);

}


// Crear algunas partículas

for (let i = 0; i < 18; i++) {

    crearParticula();

}



// Crear nuevas periódicamente

setInterval(() => {

    crearParticula();

}, 1200);



/* =====================================================
   6. CARTA PERSONAL
===================================================== */

const botonCarta =
    document.getElementById("abrirCarta");

const cartaPersonal =
    document.getElementById("cartaPersonal");

const cerrarCarta =
    document.getElementById("cerrarCarta");


if (botonCarta && cartaPersonal) {

    botonCarta.addEventListener(
        "click",
        () => {

            cartaPersonal.classList.add(
                "mostrar"
            );

            document.body.classList.add(
                "modal-abierto"
            );

        }
    );

}


if (cerrarCarta && cartaPersonal) {

    cerrarCarta.addEventListener(
        "click",
        () => {

            cartaPersonal.classList.remove(
                "mostrar"
            );

            document.body.classList.remove(
                "modal-abierto"
            );

        }
    );

}


// Cerrar tocando fuera

if (cartaPersonal) {

    cartaPersonal.addEventListener(
        "click",
        (evento) => {

            if (
                evento.target ===
                cartaPersonal
            ) {

                cartaPersonal.classList.remove(
                    "mostrar"
                );

                document.body.classList.remove(
                    "modal-abierto"
                );

            }

        }
    );

}



/* =====================================================
   7. GUARDAR EN CALENDARIO
===================================================== */

const botonCalendario =
    document.getElementById(
        "guardarCalendario"
    );


if (botonCalendario) {

    botonCalendario.addEventListener(
        "click",
        () => {

            /*
               Crear archivo .ics
               para calendario.
            */

            const evento =
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Santix//Confirmacion//ES
BEGIN:VEVENT
UID:santix-confirmacion-2026
DTSTAMP:20260823T000000Z
DTSTART:20260905T143000
DTEND:20260905T180000
SUMMARY:Confirmación de Santix
DESCRIPTION:Un día especial para compartir.
LOCATION:Celebración de la Confirmación
END:VEVENT
END:VCALENDAR`;


            const archivo =
                new Blob(
                    [evento],
                    {
                        type:
                            "text/calendar"
                    }
                );


            const url =
                URL.createObjectURL(
                    archivo
                );


            const enlace =
                document.createElement(
                    "a"
                );


            enlace.href = url;

            enlace.download =
                "Confirmacion-Santix.ics";


            document.body.appendChild(
                enlace
            );


            enlace.click();


            enlace.remove();

            URL.revokeObjectURL(
                url
            );

        }
    );

}



/* =====================================================
   8. COMPARTIR INVITACIÓN
===================================================== */

const botonCompartir =
    document.getElementById(
        "compartir"
    );


if (botonCompartir) {

    botonCompartir.addEventListener(
        "click",
        async () => {

            const datos = {

                title:
                    "Mi Confirmación | Santix",

                text:
                    "Te invito a compartir conmigo este día tan especial 💙",

                url:
                    window.location.href

            };


            /*
               Si el dispositivo
               permite compartir
            */

            if (
                navigator.share
            ) {

                try {

                    await navigator.share(
                        datos
                    );

                } catch (error) {

                    // Canceló compartir

                }

            } else {

                /*
                   Si no existe compartir,
                   copiar enlace.
                */

                try {

                    await navigator.clipboard.writeText(
                        window.location.href
                    );


                    botonCompartir.textContent =
                        "ENLACE COPIADO ✓";


                    setTimeout(() => {

                        botonCompartir.textContent =
                            "COMPARTIR INVITACIÓN";

                    }, 2500);

                } catch (error) {

                    alert(
                        "Copia el enlace de esta página para compartir la invitación."
                    );

                }

            }

        }
    );

}



/* =====================================================
   9. MÚSICA
===================================================== */

const botonMusica =
    document.getElementById(
        "botonMusica"
    );

const musica =
    document.getElementById(
        "musica"
    );


if (botonMusica && musica) {

    botonMusica.addEventListener(
        "click",
        () => {

            if (
                musica.paused
            ) {

                musica.play();

                botonMusica.textContent =
                    "♫";

                botonMusica.classList.add(
                    "musica-activa"
                );

            } else {

                musica.pause();

                botonMusica.textContent =
                    "♫";

                botonMusica.classList.remove(
                    "musica-activa"
                );

            }

        }
    );

}



/* =====================================================
   10. BOTÓN DE UBICACIÓN
===================================================== */

const botonUbicacion =
    document.querySelector(
        ".boton-ubicacion"
    );


if (botonUbicacion) {

    botonUbicacion.addEventListener(
        "click",
        () => {

            botonUbicacion.textContent =
                "ABRIENDO MAPA...";

        }
    );

}



/* =====================================================
   11. EFECTO SUAVE EN EL CALENDARIO
===================================================== */

const diaElegido =
    document.querySelector(
        ".dia.elegido"
    );


if (diaElegido) {

    setInterval(() => {

        diaElegido.classList.toggle(
            "brillar"
        );

    }, 1800);

}



/* =====================================================
   12. CIERRE DE LA INVITACIÓN
===================================================== */

const final =
    document.querySelector(
        ".final"
    );


if (final) {

    const observadorFinal =
        new IntersectionObserver(
            (entradas) => {

                entradas.forEach(
                    (entrada) => {

                        if (
                            entrada.isIntersecting
                        ) {

                            final.classList.add(
                                "final-visible"
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.3
            }
        );


    observadorFinal.observe(
        final
    );

}