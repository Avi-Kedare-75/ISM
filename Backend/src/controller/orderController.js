const Order = require('../schema/orderSchema');
const Inventory = require('../schema/inventorySchema');

async function createOrder(req, res) {
    try {
        const { items } = req.body.order;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ msg: "Invalid Order" });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const d = await Inventory.findById(item.inventory);

            if (!d) {
                return res.status(404).json({ msg: "Inventory not found" });
            }
            if (
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0 ||
                item.quantity > d.quantity
            ) {
                return res.status(409).json({ msg: "Insufficient stock" });
            }

            totalAmount += item.quantity * d.price;

            orderItems.push({
                inventory: d._id,
                quantity: item.quantity,
                price: d.price
            });
        }

        // Deduct inventory stock
        for (const item of orderItems) {
            await Inventory.findByIdAndUpdate(
                item.inventory,
                { $inc: { quantity: -item.quantity } }
            );
        }

        const data = await Order.create({
            user: req.user._id,
            items: orderItems,
            totalAmount,
            status: "pending"
        });

        return res.status(201).json({
            msg: "Order Confirmed",
            data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

async function getOrder(req, res) {
    try {
        const data = await Order.find({ user: req.user._id });

        return res.status(200).json({
            msg: "Order List",
            data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

module.exports = { createOrder, getOrder };