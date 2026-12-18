import PhotoModel from "../models/photoModel.js";

const PhotoController = {
    // Összes fotó lekérése
    async getAll(req, res) {
        try {
            const photos = await PhotoModel.getAll();
            res.json(photos);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Hiba történt a fotók lekérése során.' });
        }
    },

    // Új fotó hozzáadása
    async create(req, res) {
        try {
            const userId = 1; // TESZT: Feltételezzük, hogy a felhasználó azonosítója a req.user objektumban található
            if (!req.body.title || !req.body.description) {
                return res.status(400).json({ error: 'Hiányzó mezők: user_id, title, description, image_path szükségesek.' });
            }
            const photo = await PhotoModel.create(
                {
                    user_id: userId,
                    title: req.body.title,
                    description: req.body.description,
                    image_path: req.file.filename // A feltöltött fájl elérési útja a req.file objektumból
                }
            );
            res.status(201).json(photo);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Hiba történt a fotó létrehozása során.' });
        }
    }
}

export default PhotoController;