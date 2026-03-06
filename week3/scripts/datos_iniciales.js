import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Content from '../models/Content.js';
import Rating from '../models/Rating.js';
import List from '../models/List.js';

const seedData = async () => {
    await connectDB();

    try {
        // Clear all collections
        await User.deleteMany({});
        await Content.deleteMany({});
        await Rating.deleteMany({});
        await List.deleteMany({});

        console.log('Database cleaned');

        // Predefined IDs to maintain relationships
        const contentIds = {
            serie1: new mongoose.Types.ObjectId(),
            pelicula1: new mongoose.Types.ObjectId(),
            pelicula2: new mongoose.Types.ObjectId(),
            serie2: new mongoose.Types.ObjectId(),
            serie3: new mongoose.Types.ObjectId(),
            pelicula3: new mongoose.Types.ObjectId(),
            serie4: new mongoose.Types.ObjectId(),
            serie5: new mongoose.Types.ObjectId(),
            pelicula4: new mongoose.Types.ObjectId(),
            serie6: new mongoose.Types.ObjectId(),
            pelicula5: new mongoose.Types.ObjectId()
        };

        const userIds = {
            carlos: new mongoose.Types.ObjectId(),
            laura: new mongoose.Types.ObjectId(),
            andres: new mongoose.Types.ObjectId(),
            valeria: new mongoose.Types.ObjectId(),
            miguel: new mongoose.Types.ObjectId(),
            sofia: new mongoose.Types.ObjectId()
        };

        // 1. Insert Content
        const contents = [
            {
                _id: contentIds.pelicula1,
                titulo: "Pelicula 1",
                tipo: "pelicula",
                generos: ["ciencia ficcion", "accion", "suspenso"],
                duracion_min: 148,
                anio_estreno: 2010,
                idioma_original: "ingles",
                clasificacion: "PG-13",
                sinopsis: "Synopsis for Pelicula 1",
                reparto: ["Actor A", "Actor B", "Actor C"],
                calificacion_promedio: 8.8
            },
            {
                _id: contentIds.serie1,
                titulo: "Serie 1",
                tipo: "serie",
                generos: ["drama", "crimen", "suspenso"],
                temporadas: 5,
                anio_estreno: 2008,
                idioma_original: "ingles",
                clasificacion: "R",
                sinopsis: "Synopsis for Serie 1",
                reparto: ["Actor D", "Actor E", "Actor F"],
                calificacion_promedio: 9.5
            },
            {
                _id: contentIds.pelicula2,
                titulo: "Pelicula 2",
                tipo: "pelicula",
                generos: ["fantasia", "aventura", "accion"],
                duracion_min: 178,
                anio_estreno: 2001,
                idioma_original: "ingles",
                clasificacion: "PG-13",
                sinopsis: "Synopsis for Pelicula 2",
                reparto: ["Actor G", "Actor H", "Actor I"],
                calificacion_promedio: 8.9
            },
            {
                _id: contentIds.serie2,
                titulo: "Serie 2",
                tipo: "serie",
                generos: ["terror", "ciencia ficcion", "drama"],
                temporadas: 4,
                anio_estreno: 2016,
                idioma_original: "ingles",
                clasificacion: "PG-13",
                sinopsis: "Synopsis for Serie 2",
                reparto: ["Actor J", "Actor K", "Actor L"],
                calificacion_promedio: 8.7
            },
            {
                _id: contentIds.serie3,
                titulo: "Serie 3",
                tipo: "serie",
                generos: ["drama", "historia", "biografia"],
                temporadas: 6,
                anio_estreno: 2016,
                idioma_original: "ingles",
                clasificacion: "PG",
                sinopsis: "Synopsis for Serie 3",
                reparto: ["Actor M", "Actor N", "Actor O"],
                calificacion_promedio: 8.2
            },
            {
                _id: contentIds.pelicula3,
                titulo: "Pelicula 3",
                tipo: "pelicula",
                generos: ["ciencia ficcion", "aventura", "drama"],
                duracion_min: 169,
                anio_estreno: 2014,
                idioma_original: "ingles",
                clasificacion: "PG-13",
                sinopsis: "Synopsis for Pelicula 3",
                reparto: ["Actor P", "Actor Q", "Actor R"],
                calificacion_promedio: 8.6
            },
            {
                _id: contentIds.serie4,
                titulo: "Serie 4",
                tipo: "serie",
                generos: ["ciencia ficcion", "suspenso", "misterio"],
                temporadas: 3,
                anio_estreno: 2017,
                idioma_original: "aleman",
                clasificacion: "R",
                sinopsis: "Synopsis for Serie 4",
                reparto: ["Actor S", "Actor T", "Actor U"],
                calificacion_promedio: 8.8
            },
            {
                _id: contentIds.serie5,
                titulo: "Serie 5",
                tipo: "serie",
                generos: ["fantasia", "accion", "aventura"],
                temporadas: 3,
                anio_estreno: 2019,
                idioma_original: "ingles",
                clasificacion: "R",
                sinopsis: "Synopsis for Serie 5",
                reparto: ["Actor V", "Actor W", "Actor X"],
                calificacion_promedio: 8.1
            },
            {
                _id: contentIds.pelicula4,
                titulo: "Pelicula 4",
                tipo: "pelicula",
                generos: ["drama", "suspenso", "comedia negra"],
                duracion_min: 132,
                anio_estreno: 2019,
                idioma_original: "coreano",
                clasificacion: "R",
                sinopsis: "Synopsis for Pelicula 4",
                reparto: ["Actor Y", "Actor Z", "Actor AA"],
                calificacion_promedio: 8.5
            },
            {
                _id: contentIds.serie6,
                titulo: "Serie 6",
                tipo: "serie",
                generos: ["drama", "terror", "accion"],
                temporadas: 2,
                anio_estreno: 2023,
                idioma_original: "ingles",
                clasificacion: "R",
                sinopsis: "Synopsis for Serie 6",
                reparto: ["Actor BB", "Actor CC", "Actor DD"],
                calificacion_promedio: 8.9
            },
            {
                _id: contentIds.pelicula5,
                titulo: "Pelicula 5",
                tipo: "pelicula",
                generos: ["crimen", "drama", "suspenso"],
                duracion_min: 122,
                anio_estreno: 2019,
                idioma_original: "ingles",
                clasificacion: "R",
                sinopsis: "Synopsis for Pelicula 5",
                reparto: ["Actor EE", "Actor FF", "Actor GG"],
                calificacion_promedio: 7.3
            }
        ];
        await Content.insertMany(contents);
        console.log('Content seeded');

        // 2. Insert Users
        const users = [
            {
                _id: userIds.carlos,
                nombre: "Carlos Mendoza",
                email: "carlos.mendoza@email.com",
                pais: "Colombia",
                suscripcion: "premium",
                fecha_registro: new Date("2023-01-15"),
                historial: [
                    { contenido_id: contentIds.serie1, titulo: "Serie 1", fecha_vista: new Date("2024-11-10"), porcentaje_visto: 100 },
                    { contenido_id: contentIds.pelicula1, titulo: "Pelicula 1", fecha_vista: new Date("2024-12-03"), porcentaje_visto: 100 }
                ]
            },
            {
                _id: userIds.laura,
                nombre: "Laura Ríos",
                email: "laura.rios@email.com",
                pais: "México",
                suscripcion: "estandar",
                fecha_registro: new Date("2022-06-10"),
                historial: [
                    { contenido_id: contentIds.serie2, titulo: "Serie 2", fecha_vista: new Date("2024-09-15"), porcentaje_visto: 100 }
                ]
            },
            {
                _id: userIds.andres,
                nombre: "Andrés Torres",
                email: "andres.torres@email.com",
                pais: "Argentina",
                suscripcion: "basico",
                fecha_registro: new Date("2024-03-22"),
                historial: []
            }
        ];
        await User.insertMany(users);
        console.log('Users seeded');

        // 3. Insert Ratings
        const ratings = [
            {
                usuario_id: userIds.carlos,
                contenido_id: contentIds.serie1,
                titulo_contenido: "Serie 1",
                calificacion: 10,
                comentario: "Excellent series.",
                fecha: new Date("2024-08-05"),
                utiles: 42
            },
            {
                usuario_id: userIds.laura,
                contenido_id: contentIds.pelicula1,
                titulo_contenido: "Pelicula 1",
                calificacion: 9,
                comentario: "Great movie.",
                fecha: new Date("2024-12-10"),
                utiles: 28
            }
        ];
        await Rating.insertMany(ratings);
        console.log('Ratings seeded');

        // 4. Insert Lists
        const lists = [
            {
                usuario_id: userIds.carlos,
                nombre: "My Favorites",
                privada: false,
                items: [
                    { contenido_id: contentIds.serie1, titulo: "Serie 1", tipo: "serie" }
                ]
            },
            {
                usuario_id: userIds.andres,
                nombre: "Watch later",
                privada: true,
                items: []
            }
        ];
        await List.insertMany(lists);
        console.log('Lists seeded');

        console.log('Seeding completed successfully');
        process.exit();
    } catch (error) {
        console.error(`Seeding error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
