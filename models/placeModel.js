// Este archivo define cómo debe lucir un "Lugar" en nuestra app

export const createPlace = (nombre, tipo, descripcion, lat, lng) => {
  return {
    id: Date.now(), // identificador único
    nombre,         // nombre del lugar
    tipo,           // edificio, salón, laboratorio, oficina
    descripcion,    // breve descripción
    coordenadas: { lat, lng }, // coordenadas GPS
    fotos: [],      // URIs de imágenes asociadas
    reseñas: []     // reseñas [{texto, fecha}]
  };
};
