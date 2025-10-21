const express = require('express')
const { getAddedTodos } = require('../util/statistics')
const router = express.Router();

router.get('/', async (_, res) => {
    const addedTodos = await getAddedTodos()

    res.send({
        "added_todos": addedTodos
    })
})

module.exports = router;