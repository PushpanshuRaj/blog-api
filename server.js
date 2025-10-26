require('dotenv').config();
const express = require('express');
const connectWithDb = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/post', postRoutes);
app.use('/api/v1/comment', commentRoutes);

app.get('/', (req, res) => res.send('<h1>This is homepage</h1>'));

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
connectWithDb()
  .then(() => {
    app.listen(PORT, () => console.log('Server started on port', PORT));
  })
  .catch(err => {
    console.error('DB connection failed', err);
  });

module.exports = app;
