const express = require('express');
const router = express.Router();
const Message = require('../models/message');

const messageController = require('../controller/messageController');
// GET all messages
router.get('/', messageController.getMessages);
// POST create message
router.post('/', messageController.createMessage);
// DELETE message
router.delete('/:id', messageController.deleteMessage);
// PATCH répondre à un message (champ "reponse")
router.patch('/:id/repondre', async (req, res) => {
  try {
    const message = await require('../models/message').findByIdAndUpdate(
      req.params.id,
      { reponse: req.body.reponse },
      { new: true }
    );
    res.json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
module.exports = router;
