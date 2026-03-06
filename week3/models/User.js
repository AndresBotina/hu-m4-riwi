import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    pais: { type: String },
    suscripcion: {
        type: String,
        required: true,
        enum: ['basico', 'estandar', 'premium']
    },
    fecha_registro: { type: Date, default: Date.now },
    historial: [{
        contenido_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Content' },
        titulo: String,
        fecha_vista: Date,
        porcentaje_visto: { type: Number, min: 0, max: 100 }
    }]
});

// Index for email search is already implicit with unique: true
const User = mongoose.model('User', userSchema, 'usuarios');

export default User;
