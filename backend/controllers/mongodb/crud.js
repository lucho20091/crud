const Text = require("../../models/mongodb/Text");

const get_texts = async (req, res) => {
  try {
    const texts = await Text.find();
    res.status(200).json(texts);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const get_text = async (req, res) => {
  try {
    const id = req.params.id;
    const text = await Text.findById(id);
    res.status(200).json({ message: "found", text });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
const post_text = async (req, res) => {
  try {
    const { text } = req.body;
    console.log(text);
    const TextCreation = await Text.create({
      text,
    });
    res.status(200).json({ message: "added successfully", TextCreation });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const edit_text = async (req, res) => {
  try {
    const { text } = req.body;
    const id = req.params.id;
    const textEdit = await Text.findByIdAndUpdate(id, { text });
    res.status(200).json({ message: "updated successfully", textEdit });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const delete_text = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteItem = await Text.findByIdAndDelete(id);
    res.status(200).json({ message: "deleted successfully", deleteItem });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { post_text, get_texts, get_text, edit_text, delete_text };
