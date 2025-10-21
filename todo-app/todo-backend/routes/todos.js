const express = require('express');
const { Todo } = require('../mongo')
const { incrementTodos } = require('../util/statistics')
const router = express.Router();

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })
  /* TODO: Increment added todos count in redis */
  await incrementTodos()

  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params
  req.todo = await Todo.findById(id)
  if (!req.todo) return res.sendStatus(404)

  next()
}

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.delete()
  res.sendStatus(200);
});

/* GET single todo by id. */
singleRouter.get('/', async (req, res) => {
  res.send(req.todo);
});

/* PUT update todo by id. */
singleRouter.put('/', async (req, res) => {
  Object.assign(req.todo, req.body)
  const savedTodo = await req.todo.save()
  res.send(savedTodo);
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
