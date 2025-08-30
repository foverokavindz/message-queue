const express = require('express');
const bodyParser = require('body-parser');
const Producer = require('./producer');

const app = express();
const producer = new Producer();

app.use(bodyParser.json('application/json'));

app.post('/sendlogs', async (req, res, next) => {
	const { routingKey, message } = req.body;
	try {
		await producer.publishMessage(routingKey, message);

		res.status(200).send('Message sent successfully');
	} catch (error) {
		console.log(error);
	}
});

app.listen(3000, () => {
	console.log('Server is listening on port 3000');
});
