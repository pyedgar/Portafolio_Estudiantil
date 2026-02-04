// ============================================
// Datos iniciales para el sistema de actividades
// ============================================

const datosActividades = {
    actividades: [
        {
            id: 1,
            titulo: "Introducción a SOA",
            descripcion: "Investigación sobre los principios de la Arquitectura Orientada a Servicios y sus aplicaciones en el desarrollo web moderno.",
            unidad: "1",
            tipo: "teoria",
            estado: "revisado",
            responsable: "ambos",
            fechaCreacion: "2026-01-15",
            fechaEntrega: "2026-01-20",
            fechaRevisado: "2026-01-22",
            archivos: [],
            archivosBase64: [],
            url: "https://docs.google.com/document/d/ejemplo-soa",
            notas: "Excelente investigación, cubrió todos los puntos solicitados.",
            calificacion: 10
        },
        {
            id: 2,
            titulo: "Implementación API REST",
            descripcion: "Desarrollo de una API RESTful para gestión de usuarios utilizando Node.js y Express.",
            unidad: "2",
            tipo: "practica",
            estado: "entregado",
            responsable: "ramiro",
            fechaCreacion: "2026-01-25",
            fechaEntrega: "2026-02-05",
            fechaRevisado: null,
            archivos: [],
            archivosBase64: [],
            url: "https://github.com/ramiro/api-rest-demo",
            notas: "Implementación completa con autenticación JWT y documentación Swagger.",
            calificacion: null
        },
        {
            id: 3,
            titulo: "Geolocalización con Google Maps API",
            descripcion: "Integración de la API de Google Maps en una aplicación web para mostrar ubicaciones.",
            unidad: "2",
            tipo: "practica",
            estado: "pendiente",
            responsable: "edgar",
            fechaCreacion: "2026-01-28",
            fechaEntrega: "2026-02-10",
            fechaRevisado: null,
            archivos: [],
            archivosBase64: [],
            url: "https://github.com/edgar/geolocalizacion-maps",
            notas: "En desarrollo",
            calificacion: null
        }
    ],

    estudiantes: {
        edgar: {
            nombre: "Edgar Reyes de la Cruz",
            id: "20261234",
            email: "24040044@alumno.utc.edu.mx",
            avatar: "assets/images/edgar.jpeg",
            habilidades: ["HTML/CSS", "JavaScript", "Bootstrap", "React", "Diseño UI/UX"]
        },
        ramiro: {
            nombre: "Ramiro Alejandro",
            id: "20265678",
            email: "24040004@alumno.utc.edu.mx",
            avatar: "assets/images/ramiro.jpeg",
            habilidades: ["Node.js", "Express", "MongoDB", "API REST", "Git"]
        }
    },

    unidades: {
        "1": {
            nombre: "Unidad 1 - Introducción al Desarrollo Web Orientado a Servicios",
            temas: [
                "Paradigma del desarrollo de aplicaciones orientadas a servicios",
                "Arquitectura Orientada a Servicios (SOA)",
                "Servicios en la nube (SaaS, PaaS, IaaS)",
                "Aplicaciones web híbridas (Mashup)"
            ],
            responsable: "ambos"
        },
        "2": {
            nombre: "Unidad 2 - Implementación de Interfaz de Programación de Aplicaciones (API)",
            temas: [
                "Geolocalización",
                "Redes Sociales",
                "Bases de Datos",
                "Plataformas On-Line",
                "Plataformas Streaming"
            ],
            responsable: "ramiro"
        },
        "3": {
            nombre: "Unidad 3 - Desarrollo de una Interfaz de Programación de Aplicaciones (API)",
            temas: [
                "Diseño de APIs RESTful",
                "Documentación con Swagger/OpenAPI",
                "Autenticación y autorización",
                "Versionado de APIs",
                "Pruebas de APIs"
            ],
            responsable: "ramiro"
        },
        "4": {
            nombre: "Unidad 4 - Implementación",
            temas: [
                "Despliegue en servidores web",
                "Configuración de dominios y SSL",
                "Monitoreo y logs",
                "Escalabilidad y balanceo de carga",
                "Backup y recuperación"
            ],
            responsable: "edgar"
        }
    },

    tiposActividad: {
        teoria: {
            nombre: "Teoría / Documentación",
            icono: "bi-book",
            color: "info",
            badge: "info"
        },
        practica: {
            nombre: "Práctica / Ejercicio",
            icono: "bi-code-slash",
            color: "success",
            badge: "success"
        },
        evidencia: {
            nombre: "Evidencia / Capturas",
            icono: "bi-camera",
            color: "warning",
            badge: "warning"
        },
        proyecto: {
            nombre: "Proyecto",
            icono: "bi-rocket-takeoff",
            color: "danger",
            badge: "danger"
        }
    },

    estadosActividad: {
        pendiente: {
            nombre: "Pendiente",
            icono: "bi-clock",
            color: "warning",
            badge: "warning"
        },
        entregado: {
            nombre: "Entregado",
            icono: "bi-check-circle",
            color: "info",
            badge: "info"
        },
        vencido: {
            nombre: "Vencido",
            icono: "bi-exclamation-circle",
            color: "danger",
            badge: "danger"
        },
        revisado: {
            nombre: "Revisado",
            icono: "bi-star-fill",
            color: "success",
            badge: "success"
        }
    }
};

// Función para inicializar datos en localStorage si no existen
function inicializarDatos() {
    if (!localStorage.getItem('actividades')) {
        localStorage.setItem('actividades', JSON.stringify(datosActividades.actividades));
    }
    
    if (!localStorage.getItem('contadorId')) {
        localStorage.setItem('contadorId', '3'); // Empezamos desde 3 porque ya tenemos 3 actividades
    }
}

// Exportar datos al ámbito global
window.datosActividades = datosActividades;
window.inicializarDatos = inicializarDatos;