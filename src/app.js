const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/hello', (req, res) => {
  const name = _.escape(req.query.name || 'world');
  res.send(`Hello, ${name}!`);
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Listening on ${port}`));
}

module.exports = app;
