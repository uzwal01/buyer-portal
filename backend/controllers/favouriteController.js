import User from '../models/User.js';
import Property from '../models/Property.js';


export const getFavourites = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).populate('favourites');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ favourites: user.favourites });

    }
    catch (error) {
         return res.status(500).json({ message: error.message });
    }
};



export const addToFavourites = async (req, res) => {
    try {
        const { propertyId } = req.params;

        const property = await Property.findById(propertyId);

        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.favourites.includes(propertyId)) {
            return res.status(409).json({ message: 'Property already in favourites' });
        }

        user.favourites.push(propertyId);
        await user.save();

        res.status(200).json({ message: 'Property added to favourites' });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
};




export const removeFavourite = async (req, res) => {
    try {
        const { propertyId } = req.params;

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.favourites.includes(propertyId)) {
            return res.status(409).json({ message: 'Property not in favourites' });
        }

        user.favourites.pull(propertyId);
        await user.save();


        res.status(200).json({ message: 'Property removed from favourites' });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
};