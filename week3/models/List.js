import mongoose from 'mongoose';

const listSchema = new mongoose.Schema({
    usuario_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    nombre: { type: String, required: true },
    privada: { type: Boolean, default: true },
    items: [{
        contenido_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Content' },
        titulo: String,
        tipo: { type: String, enum: ['pelicula', 'serie'] },
        fecha_agregado: { type: Date, default: Date.now }
    }]
});

const List = mongoose.model('List', listSchema, 'listas');

export default List;
