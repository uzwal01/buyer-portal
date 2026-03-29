import express from 'express';
import { getFavourites, addToFavourites, removeFavourite } from '../controllers/favouriteController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/:propertyId', authMiddleware, addToFavourites);
router.get('/', authMiddleware, getFavourites);
router.delete('/:propertyId', authMiddleware, removeFavourite);

export default router;