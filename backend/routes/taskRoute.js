const express = require('express');
const router = express.Router();
const taskController = require('../controller/taskController');

router.route('/addTask').post(taskController.setTask);

module.exports = router;
