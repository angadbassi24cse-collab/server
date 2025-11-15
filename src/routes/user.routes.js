const express = require('express');
const controller = require('../controllers/user.controller');
const { validateBody } = require('../middleware/validate');
const { createUserSchema, updateUserSchema } = require('../validators/user.validator');

const router = express.Router();

router.post('/', validateBody(createUserSchema), controller.createUser);
router.get('/', controller.listUsers);
router.get('/:id', controller.getUser);
router.patch('/:id', validateBody(updateUserSchema), controller.updateUser);
router.delete('/:id', controller.deleteUser);

module.exports = router;
