import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    tipo: { type: String, required: true, enum: ['pelicula', 'serie'] },
    generos: [{ type: String }],
    duracion_min: { type: Number }, // Movies only
    temporadas: { type: Number },   // Series only
    anio_estreno: { type: Number, required: true },
    idioma_original: { type: String },
    clasificacion: { type: String, enum: ['G', 'PG', 'PG-13', 'R'] },
    sinopsis: { type: String },
    reparto: [{ type: String }],
    calificacion_promedio: { type: Number, default: 0, min: 0, max: 10 },
    disponible: { type: Boolean, default: true }
});

// Required indexes for performance
contentSchema.index({ titulo: 1 });
contentSchema.index({ generos: 1 });
contentSchema.index({ calificacion_promedio: -1 });

const Content = mongoose.model('Content', contentSchema, 'contenido');

export default Content;
