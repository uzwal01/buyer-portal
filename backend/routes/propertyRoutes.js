import express from 'express';
import Property from '../models/Property.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const properties = await Property.find();
        res.status(200).json({ properties });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

