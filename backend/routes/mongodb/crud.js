const express = require("express");
const router = express.Router();
const crud_controller = require("../../controllers/mongodb/crud");

router.get("/", crud_controller.get_texts);
router.get("/:id", crud_controller.get_text);
router.put("/:id", crud_controller.edit_text);
router.delete("/:id", crud_controller.delete_text);
router.post("/", crud_controller.post_text);

module.exports = router;
