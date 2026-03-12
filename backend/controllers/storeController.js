const Store = require("../models/Store");

exports.addStore = async (req, res) => {

  try {

    const store = await Store.create(req.body);

    res.json(store);

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getStores = async (req, res) => {

  try {

    const stores = await Store.find();

    res.json(stores);

  } catch (error) {
    res.status(500).json(error);
  }
};