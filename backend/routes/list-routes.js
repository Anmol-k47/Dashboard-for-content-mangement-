const express = require("express");
const router = express.Router();
const listController = require("../controllers/list-controller");

// GET all list items
router.get("/get_list", listController.getListItems);
// POST new list item
router.post("/add_list", listController.addListItem);
// DELETE list item
router.post("/delete_list", listController.deleteListItem);
// UPDATE list item
router.post("/update_list", listController.updateListItem);

module.exports = router;
