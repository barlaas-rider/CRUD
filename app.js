const express = require('express')
const app = express();
const moviesRouter = require('./Routes/routes')
app.use(express.json());
app.use('/movies', moviesRouter)
const port = 3000;
app.listen(port, () => {
    console.log(`server listening to ${port}`)
});