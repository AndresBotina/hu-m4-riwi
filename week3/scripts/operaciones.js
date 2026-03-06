import User from '../models/User.js';
import Content from '../models/Content.js';
import Rating from '../models/Rating.js';
import List from '../models/List.js';

export const runQueries = async () => {
    console.log('\n--- QUERIES ---');

    // 3.1 $gt operator - Find movies longer than 120 minutes
    const longMovies = await Content.find({ tipo: "pelicula", duracion_min: { $gt: 120 } }, { titulo: 1, duracion_min: 1, _id: 0 });
    console.log('Movies > 120min:', longMovies.length);

    // 3.4 $in operator - Find content in specific genres
    const dramaSuspenso = await Content.find({ generos: { $in: ["drama", "suspenso"] } }, { titulo: 1, _id: 0 });
    console.log('Drama/Thriller content:', dramaSuspenso.length);

    // 3.7 $regex operator - Search titles containing "Pelicula"
    const searchEl = await Content.find({ titulo: { $regex: /Pelicula/i } }, { titulo: 1, _id: 0 });
    console.log('Titles with "Pelicula":', searchEl.map(c => c.titulo));
};

export const runUpdates = async () => {
    console.log('\n--- UPDATES ---');

    // 4.1 updateOne - Update specific content rating
    await Content.updateOne({ titulo: "Serie 5" }, { $set: { calificacion_promedio: 8.3 } });
    console.log('Success: Updated rating for Serie 5');

    // 4.3 updateMany - Set availability for all series
    const result = await Content.updateMany({ tipo: "serie" }, { $set: { disponible: true } });
    console.log(`Success: ${result.modifiedCount} series marked as available`);
};

export const runDeletes = async () => {
    console.log('\n--- DELETIONS ---');

    // 4.5 deleteOne - Remove a low utility rating
    const delOne = await Rating.deleteOne({ titulo_contenido: "Serie 5", utiles: { $lt: 12 } });
    console.log(`Success: ${delOne.deletedCount} rating removed (low utility)`);

    // 4.6 deleteMany - Clear empty private lists
    const delMany = await List.deleteMany({ privada: true, "items.0": { $exists: false } });
    console.log(`Success: ${delMany.deletedCount} empty private lists removed`);
};

export const runAggregations = async () => {
    console.log('\n--- AGGREGATIONS ---');

    // Aggregation: Count users by country and their premium status
    const countryMetrics = await User.aggregate([
        {
            $group: {
                _id: "$pais",
                total: { $sum: 1 },
                premiumCount: {
                    $sum: { $cond: [{ $eq: ["$suscripcion", "premium"] }, 1, 0] }
                }
            }
        },
        { $project: { _id: 0, country: "$_id", total: 1, premiumCount: 1 } }
    ]);
    console.log('Users by country:', countryMetrics);
};
