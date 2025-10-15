const List = require("../models/list_model");


// Get all list items
const getListItems = async (req, res) => {
  try {
    const items = await List.find({ current_status: { $ne: "completed" } })
  .sort({ createdAt: -1 });
    res.status(200).json({ results: items });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching list items", error: error.message });
  }
};


const addListItem = async (req, res) => {
  try {
    const item = new List({
      ...req.body,
      current_status: "pending" // Set default status
    });

    await item.save();
    res.status(201).json({ message: "List item added", item });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error adding list item", error: error.message });
  }
};

// Delete a list item
const deleteListItem = async (req, res) => {
  const id = req.body._id || req.params.id;
  try {
    const deleted = await List.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "List item not found" });
    }
    res.status(200).json({ message: "List item deleted" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting list item", error: error.message });
  }
};

// Update a list item
const updateListItem = async (req, res) => {
  const id = req.body._id || req.params.id;

  try {
    const updated = await List.findByIdAndUpdate(
      id,
      { current_status: "completed" }, // ✅ Only update this field
      { new: true } // Return updated document
    );

    if (!updated) {
      return res.status(404).json({ message: "List item not found" });
    }

    res.status(200).json({ message: "List item updated", item: updated });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating list item", error: error.message });
  }
};


module.exports = {
  getListItems,
  addListItem,
  deleteListItem,
  updateListItem,
};
