// Demo de Beguer Carpinteros (Santa Coloma de Gramenet) sobre «Galería» (carpinteria-madera-4).
// Datos de su ficha de Google: nombre, dirección, coordenadas, teléfono y horario. La ficha no tiene
// fotos: todas las imágenes son de IA (petición de Ysst, 17-dic-2026), como piezas de galería y no
// como trabajos (nada de IA en /trabajos con ubicación ni año). PROVISIONAL, pendiente de Antonio:
// servicios, WhatsApp (= móvil de la ficha), email, nombre legal, NIF y zonas. Ver CLIENTE-REAL.md.
import { defineSiteConfig, type Imagen } from "@andrei-leads/core";

const ia = (src: string, alt: string): Imagen => ({ src: `/ejemplo/${src}`, alt, origen: "ia" });

export default defineSiteConfig({
  negocio: {
    nombre: "Beguer Carpinteros",
    nombreLegal: "Beguer Carpinteros", // provisional
    nif: "B00000000", // provisional
    sector: "Carpintería a medida",
    descripcionCorta:
      "Carpintería en Santa Coloma de Gramenet. Cocinas, armarios y muebles de madera a medida para casas y locales.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34669482442",
    whatsapp: "+34669482442", // provisional: el móvil de la ficha
    email: "info@beguer-carpinteros.example", // provisional
    direccion: { calle: "Av. de Catalunya, 29", cp: "08924", ciudad: "Santa Coloma de Gramenet", provincia: "Barcelona" },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "08:00", cierra: "13:30" },
      { dias: ["lunes", "martes", "miercoles", "jueves"], abre: "15:00", cierra: "18:00" },
    ],
    coordenadas: { lat: 41.4577272, lng: 2.2038478 },
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=12694162847862868657",
  },
  // provisional
  zonas: ["Santa Coloma de Gramenet", "Badalona", "Barcelona", "Sant Adrià de Besòs", "Montcada i Reixac"],
  // provisional: servicios típicos de carpintería, pendientes de Antonio
  servicios: [
    {
      titulo: "Cocinas a medida",
      slug: "cocinas",
      descripcion: "Muebles de cocina de madera o lacados, fabricados a la medida de tu espacio.",
      imagenes: [ia("cocina-fresno-gracia.webp", "Cocina de madera de fresno con encimera de mármol")],
    },
    {
      titulo: "Armarios y vestidores",
      slug: "armarios-y-vestidores",
      descripcion: "Armarios empotrados y vestidores de suelo a techo, aprovechando cada hueco.",
      imagenes: [ia("armario-roble-eixample.webp", "Armario de roble de suelo a techo")],
    },
    {
      titulo: "Muebles a medida",
      slug: "muebles-a-medida",
      descripcion: "Mesas, aparadores, cabeceros y bancos de madera maciza, hechos para tu casa.",
      imagenes: [ia("hero-aparador-nogal.webp", "Aparador bajo de nogal")],
    },
    {
      titulo: "Estanterías y librerías",
      slug: "estanterias",
      descripcion: "Estanterías de pared y librerías de suelo a techo.",
      imagenes: [ia("estanteria-modular.webp", "Estantería de nogal")],
    },
    {
      titulo: "Revestimientos de madera",
      slug: "revestimientos",
      descripcion: "Paredes y techos de lamas o paneles de madera, con puertas enrasadas.",
      imagenes: [ia("lamas-roble-poblenou.webp", "Pared de lamas de roble con una puerta enrasada")],
    },
    {
      titulo: "Locales y comercios",
      slug: "locales",
      descripcion: "Mostradores, estanterías y mobiliario para tiendas y negocios.",
      mensajeWhatsapp: "Hola, quiero presupuesto de carpintería para un local.",
      imagenes: [ia("mostrador-born.webp", "Mostrador y estantes de roble en una tienda")],
    },
  ],
  trabajos: [],
  galeria: [
    { ...ia("hero-aparador-nogal.webp", "Aparador bajo de nogal contra una pared blanca"), titulo: "Aparador de nogal" },
    { ...ia("cocina-fresno-gracia.webp", "Cocina de fresno con encimera de mármol"), titulo: "Cocina de fresno" },
    { ...ia("lamas-roble-poblenou.webp", "Pared de lamas de roble con una puerta enrasada"), titulo: "Pared de lamas" },
    { ...ia("armario-roble-eixample.webp", "Armario de roble de suelo a techo con molduras"), titulo: "Armario de roble" },
    { ...ia("mesa-comedor.webp", "Mesa de comedor de roble macizo"), titulo: "Mesa de comedor" },
    { ...ia("estanteria-modular.webp", "Estantería de pared de nogal"), titulo: "Estantería de nogal" },
    { ...ia("mostrador-born.webp", "Mostrador y estantes de roble en una tienda"), titulo: "Mostrador de tienda" },
    { ...ia("banco-recibidor.webp", "Banco recibidor de roble sobre baldosa hidráulica"), titulo: "Banco recibidor" },
    { ...ia("cabecero-nogal.webp", "Cabecero de cama de nogal"), titulo: "Cabecero de nogal" },
    { ...ia("detalle-ensamble-bn.webp", "Ensamble a inglete en blanco y negro"), titulo: "Ensamble a inglete" },
    { ...ia("detalle-tirador-bn.webp", "Tirador mecanizado en el canto de un frente, en blanco y negro"), titulo: "Tirador mecanizado" },
  ],
  imagenesHero: [ia("hero-aparador-nogal.webp", "Aparador bajo de nogal contra una pared blanca")],
  empresa: {
    imagenes: [
      ia("obrador-bn.webp", "Taller de carpintería con piezas en proceso"),
      ia("obrador-tablones-bn.webp", "Tablones de madera apoyados en la pared del taller"),
    ],
  },
  seo: {
    titulo: "Beguer Carpinteros · Carpintería en Santa Coloma",
    descripcion: "Cocinas, armarios y muebles de madera a medida en Santa Coloma de Gramenet y alrededores.",
    url: "https://web-beguer-carpinteros.vercel.app",
  },
  analitica: { vercel: true },
});
