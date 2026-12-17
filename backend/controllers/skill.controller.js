import Skill from "../models/skill.model.js";

// Add a new skill
export const createSkill = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Skill name is required"
            });
        }

        const skill = await Skill.create({
            name: name.trim(),
            user: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skill
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get logged-in user's skills
export const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find({ user: req.user._id });

        return res.status(200).json({
            success: true,
            skills
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update a skill
export const updateSkill = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Skill name is required"
            });
        }

        const skill = await Skill.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { name: name.trim() },
            { new: true, runValidators: true }
        );

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skill updated successfully",
            skill
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a skill
export const deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skill deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
