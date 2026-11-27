const Inventory = require('../schema/inventorySchema');

const allowedFields = [
    "name",
    "quantity",
    "category",
    "price",
    "description"
];

async function addInventory(req, res) {
    try {
        const { name, quantity, category, price, description } = req.body;

        if (!name || quantity == null || !category || price == null) {
            return res.status(400).json({
                msg: "Required fields are missing"
            });
        }

        const data = await Inventory.create({
            name,
            quantity,
            category,
            price,
            description
        });

        return res.status(201).json({
            msg: "Inventory added successfully",
            data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

async function removeInventory(req, res) {
    try {
        const data = await Inventory.findOneAndDelete({
            name: req.body.name
        });

        if (!data) {
            return res.status(404).json({
                msg: "Inventory not found"
            });
        }

        return res.status(200).json({
            msg: "Inventory removed successfully",
            data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

async function updateInventory(req, res) {
    try {
        const { name, updated, value } = req.body;

        if (!name || !updated || value === undefined) {
            return res.status(400).json({
                msg: "Required fields are missing"
            });
        }

        if (!allowedFields.includes(updated)) {
            return res.status(400).json({
                msg: "Invalid field to update"
            });
        }

        const data = await Inventory.findOneAndUpdate(
            { name },
            { $set: { [updated]: value } },
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                msg: "Inventory not found"
            });
        }

        return res.status(200).json({
            msg: "Inventory updated successfully",
            data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

async function getInventory(req, res) {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (page < 1 || limit < 1 || limit > 100 ||
            !Number.isInteger(page) || !Number.isInteger(limit)) {
            return res.status(400).json({
                msg: "Invalid pagination parameters"
            });
        }

        const skip = (page - 1) * limit;

        const data = await Inventory.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalItems = await Inventory.countDocuments();
        const totalPages = Math.ceil(totalItems / limit);

        return res.status(200).json({
            data,
            pagination: {
                currentPage: page,
                limit,
                totalItems,
                totalPages
            }
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}


module.exports = {
    addInventory,
    removeInventory,
    updateInventory,
    getInventory
};
