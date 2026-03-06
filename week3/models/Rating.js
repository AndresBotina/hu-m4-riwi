import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
    usuario_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    contenido_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Content', required: true },
    titulo_contenido: { type: String, required: true },
    calificacion: { type: Number, required: true, min: 1, max: 10 },
    comentario: { type: String },
    fecha: { type: Date, default: Date.now },
    utiles: { type: Number, default: 0 }
});

// Required indexes for performance
ratingSchema.index({ usuario_id: 1, fecha: -1 });
ratingSchema.index({ contenido_id: 1 });

const Rating = mongoose.model('Rating', ratingSchema, 'valoraciones');

export default Rating;
