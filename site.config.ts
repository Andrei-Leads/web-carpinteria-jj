// Demo de Carpintería J&J (Mairena del Alcor, Sevilla) sobre «Galería» (carpinteria-madera-4).
// Datos de su ficha de Google: nombre, dirección, coordenadas, teléfono, horario y fotos (las 8 que
// Google Maps enseña sin iniciar sesión, subidas por el propio negocio en 2022). PROVISIONAL, pendiente
// de Alfonso: servicios, títulos de los trabajos, WhatsApp (= móvil de la ficha), email, nombre legal,
// NIF y zonas. Ver CLIENTE-REAL.md.
import { defineSiteConfig, type Imagen } from "@andrei-leads/core";

const ficha = (src: string, alt: string): Imagen => ({ src: `/fotos/${src}`, alt, origen: "ficha-google" });

const puertasBlancas = ficha("puertas-blancas-pasillo.webp", "Pasillo con una puerta corredera y una abatible lacadas en blanco");
const puertasCristal = ficha("puertas-cristal.webp", "Dos puertas de interior blancas con tres cristales al ácido");
const puertaBano = ficha("puerta-bano.webp", "Puerta de madera oscura con tirador dorado abierta a un baño");
const armario = ficha("armario-empotrado.webp", "Armario empotrado de puertas lisas blancas");
const escalera = ficha("escalera-madera.webp", "Escalera con huellas de madera");
const suelo = ficha("suelo-laminado.webp", "Lamas de suelo laminado colocándose en un dormitorio");
const silla = ficha("silla-enea.webp", "Sillón de madera con asiento de enea en el banco del taller");
const lampara = ficha("lampara-tronco.webp", "Lámpara hecha con un tronco de madera natural");
const manillas = ficha("muestrario-manillas.webp", "Muestrario de manillas de puerta en el taller");

export default defineSiteConfig({
  negocio: {
    nombre: "Carpintería J&J",
    nombreLegal: "Carpintería J&J", // provisional
    nif: "B00000000", // provisional
    sector: "Carpintería",
    descripcionCorta:
      "Carpintería en Mairena del Alcor. Puertas de interior, armarios empotrados, escaleras, suelos y restauración de muebles de madera.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34661963380",
    whatsapp: "+34661963380", // provisional: el móvil de la ficha
    email: "info@carpinteria-jj.example", // provisional
    direccion: {
      calle: "Av. de la Trocha, parcela 29 (junto a Muebles Ocaña)",
      cp: "41510",
      ciudad: "Mairena del Alcor",
      provincia: "Sevilla",
    },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado"], abre: "07:30", cierra: "13:30" },
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "16:00", cierra: "20:00" },
    ],
    coordenadas: { lat: 37.3770396, lng: -5.7351881 },
    mensajeWhatsapp: "Hola, he visto vuestros trabajos en la web y quiero pedir presupuesto.",
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=3507914615576465886",
  },
  // provisional
  zonas: ["Mairena del Alcor", "El Viso del Alcor", "Alcalá de Guadaíra", "Carmona", "Sevilla"],
  // provisional: sacados de sus fotos, pendientes de Alfonso
  servicios: [
    {
      titulo: "Puertas de interior",
      slug: "puertas",
      descripcion: "Puertas abatibles y correderas, lisas, lacadas o con cristal, con su marco y su herraje.",
      mensajeWhatsapp: "Hola, quiero presupuesto para puertas de interior.",
      imagenes: [puertasBlancas],
    },
    {
      titulo: "Armarios empotrados",
      slug: "armarios",
      descripcion: "Armarios a medida del hueco, con puertas lisas, correderas o abatibles.",
      imagenes: [armario],
    },
    {
      titulo: "Escaleras de madera",
      slug: "escaleras",
      descripcion: "Huellas y tabicas de madera para escaleras nuevas o para revestir las de obra.",
      imagenes: [escalera],
    },
    {
      titulo: "Suelos de madera y laminados",
      slug: "suelos",
      descripcion: "Colocación de tarima y suelo laminado, con rodapiés y remates.",
      imagenes: [suelo],
    },
    {
      titulo: "Restauración de muebles",
      slug: "restauracion",
      descripcion: "Reparamos y restauramos sillas, mesas y muebles antiguos de madera.",
      imagenes: [silla],
    },
    {
      titulo: "Piezas a medida",
      slug: "a-medida",
      descripcion: "Muebles y piezas de madera hechas por encargo en nuestro taller.",
      mensajeWhatsapp: "Hola, quiero presupuesto para una pieza de madera a medida.",
      imagenes: [lampara],
    },
  ],
  // Fotos de su ficha de Google; títulos y descripciones según lo que se ve en cada foto (provisional).
  trabajos: [
    {
      titulo: "Puertas lacadas en blanco",
      slug: "puertas-lacadas-blanco",
      descripcion: "Puerta corredera y puerta abatible lacadas en blanco, con manillas en acero.",
      servicio: "puertas",
      imagenes: [puertasBlancas],
    },
    {
      titulo: "Puertas con cristal",
      slug: "puertas-con-cristal",
      descripcion: "Puertas de interior blancas con tres cristales al ácido.",
      servicio: "puertas",
      imagenes: [puertasCristal],
    },
    {
      titulo: "Puerta corredera de baño",
      slug: "puerta-corredera-bano",
      descripcion: "Puerta de madera en tono oscuro con tirador dorado.",
      servicio: "puertas",
      imagenes: [puertaBano],
    },
    {
      titulo: "Armario empotrado",
      slug: "armario-empotrado",
      descripcion: "Armario de puertas lisas blancas, de suelo a techo.",
      servicio: "armarios",
      imagenes: [armario],
    },
    {
      titulo: "Escalera de madera",
      slug: "escalera-madera",
      descripcion: "Huellas de madera sobre una escalera de obra.",
      servicio: "escaleras",
      imagenes: [escalera],
    },
    {
      titulo: "Suelo laminado",
      slug: "suelo-laminado",
      descripcion: "Colocación de suelo laminado en tono roble claro.",
      servicio: "suelos",
      imagenes: [suelo],
    },
    {
      titulo: "Sillón de enea",
      slug: "sillon-enea",
      descripcion: "Restauración de un sillón de madera con asiento de enea.",
      servicio: "restauracion",
      imagenes: [silla],
    },
    {
      titulo: "Lámpara de tronco",
      slug: "lampara-tronco",
      descripcion: "Lámpara hecha con un tronco de madera natural.",
      servicio: "a-medida",
      imagenes: [lampara],
    },
  ],
  imagenesHero: [puertasBlancas],
  empresa: {
    imagenes: [escalera, manillas],
  },
  seo: {
    titulo: "Carpintería J&J · Carpintería en Mairena del Alcor",
    descripcion: "Puertas de interior, armarios empotrados, escaleras, suelos y restauración de muebles en Mairena del Alcor.",
    url: "https://web-carpinteria-jj.vercel.app",
  },
  analitica: { vercel: true },
});
