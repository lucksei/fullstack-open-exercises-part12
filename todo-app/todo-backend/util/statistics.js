const { getAsync, setAsync } = require('../redis')

const incrementTodos = async () => {
  const addedTodosStr = await getAsync("added_todos")
  const addedTodos = parseInt(addedTodosStr) || 0
  await setAsync("added_todos", addedTodos + 1)
}

const getAddedTodos = async () => {
  const addedTodosStr = await getAsync("added_todos")
  return parseInt(addedTodosStr)
}

module.exports = {
  incrementTodos,
  getAddedTodos,
}