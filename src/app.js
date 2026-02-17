const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const setupSwagger = require('./swagger')


const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev')); 

setupSwagger(app);
const authRoutes = require('./modules/auth/auth.routes');
const serviceRoutes = require('./modules/service/service.routes');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/services', serviceRoutes)

app.use(require('./middlewares/error.middleware').errorHandler);

module.exports = app;
