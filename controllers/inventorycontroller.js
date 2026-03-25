const Inventory = require('../models/inventory');
const Product = require('../models/product');

// Tạo Product kèm Inventory
exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        const inventory = await Inventory.create({
            product: product._id,
            stock: req.body.stock || 0
        });
        res.status(201).json({ product, inventory });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getAll = async (req, res) => {
    const data = await Inventory.find().populate('product');
    res.json(data);
};

exports.getById = async (req, res) => {
    const data = await Inventory.findById(req.params.id).populate('product');
    res.json(data);
};

exports.addStock = async (req, res) => {
    const { product, quantity } = req.body;
    const result = await Inventory.findOneAndUpdate(
        { product },
        { $inc: { stock: quantity } },
        { new: true }
    );
    res.json(result);
};

exports.removeStock = async (req, res) => {
    const { product, quantity } = req.body;
    const result = await Inventory.findOneAndUpdate(
        { product, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
    );
    if (!result) return res.status(400).json({ msg: "Không đủ tồn kho" });
    res.json(result);
};

exports.reservation = async (req, res) => {
    const { product, quantity } = req.body;
    const result = await Inventory.findOneAndUpdate(
        { product, stock: { $gte: quantity } },
        { $inc: { stock: -quantity, reserved: quantity } },
        { new: true }
    );
    if (!result) return res.status(400).json({ msg: "Không đủ hàng để đặt trước" });
    res.json(result);
};

exports.sold = async (req, res) => {
    const { product, quantity } = req.body;
    const result = await Inventory.findOneAndUpdate(
        { product, reserved: { $gte: quantity } },
        { $inc: { reserved: -quantity, soldCount: quantity } },
        { new: true }
    );
    if (!result) return res.status(400).json({ msg: "Lỗi dữ liệu đơn hàng đặt trước" });
    res.json(result);
};