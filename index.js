/**
 * Module dependencies.
 */
const express = require('express');

/**
 * Constants.
 */

const port = process.env.PORT || 3000;

/**
 * Server.
 */

const app = express();

app.get('/', (_, res) => {
  res.send('<h1>Hello, Docker!!!</h1>');
});

app.listen(port, () => console.info(`Server running on port: ${port}`));

