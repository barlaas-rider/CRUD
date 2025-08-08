const express = require('express');
const controller = require('../Controller/controller')
let moviesRouter = express.Router();
moviesRouter.route('/')
.get(controller.getAllMovies)
.post(controller.createMovie)

moviesRouter.route('/:id')
.patch(controller.updateMovie)
.delete(controller.DeleteMovie)
.get(controller.getMovie)

module.exports = moviesRouter;