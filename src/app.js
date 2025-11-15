require('express-async-errors');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();

app.use(helmet());
app.use(cors());
// parse JSON bodies
// capture raw body for tolerant parsing attempts (helps salvage malformed JSON)
app.use(express.json({
	verify: (req, res, buf) => {
		req.rawBody = (req.rawBody || '') + buf.toString();
	},
}));
// also parse URL-encoded bodies (forms). capture raw body as well
app.use(express.urlencoded({
	extended: true,
	verify: (req, res, buf) => {
		req.rawBody = (req.rawBody || '') + buf.toString();
	},
}));

// middleware to try to recover from malformed JSON body parse errors.
// If express.json/urlencoded throws a SyntaxError, this handler will attempt
// to sanitize common mistakes (trailing commas/dots) and reparse. If parsing
// succeeds, the request continues to the route handlers with req.body set.
app.use((err, req, res, next) => {
	if (err && err instanceof SyntaxError && req.rawBody) {
		const raw = req.rawBody.trim();
		// basic sanitizations
		let s = raw.replace(/\.+$/g, ''); // remove trailing dots
		s = s.replace(/,\s*([}\]])/g, '$1'); // remove dangling commas
		try {
			const parsed = JSON.parse(s);
			req.body = parsed;
			return next();
		} catch (e) {
			// parsing failed; forward original error to central handler
			return next(err);
		}
	}
	return next(err);
});
app.use(morgan('combined', { stream: { write: (s) => logger.info(s.trim()) } }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api', routes);

// central error handler
app.use(errorHandler);

module.exports = app;
