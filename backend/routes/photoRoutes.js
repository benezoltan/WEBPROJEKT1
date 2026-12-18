import express from 'express';
import PhotoController from '../controllers/photoController.js';
import { singleUpload } from '../middleware/singleUpload.js';

var router = express.Router();

router.get('/', PhotoController.getAll); // Összes fotó lekérése

router.post('/',
    singleUpload('kep', {
        folder: 'uploads', prefix: 'photo',
        maxSize: 2 * 1024 * 1024, // 2 MB
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
    }),
    PhotoController.create); // Új fotó feltöltés és hozzáadása

export default router;
