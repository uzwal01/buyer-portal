import User from '../models/User.js';
export const getMe = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId).populate('favourites');

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            name: user.name,
            role: user.role,
            favourites: user.favourites
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};