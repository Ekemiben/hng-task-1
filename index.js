const express = require('express');
const stringsRouter = require('./routes/strings');

const app = express();
app.use(express.json());

// mount router
app.use('/strings', stringsRouter);

// basic health
app.get('/', (req, res) => res.json({ status: 'ok', service: 'string-analyzer-service' }));

// error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`String Analyzer Service listening on port ${PORT}`));
