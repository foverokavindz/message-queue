const amqp = require('amqplib');
// 1 - Connect to RabbitMQ server
// 2 - Create new channel
// 3 - Create the exchnage
// 4 - create the queue
// 5 - Bind the queue to the exchange
// step 6 - Consume message from th queue

async function consumeMessages() {
	// 1 - Connect to RabbitMQ server
	const connection = await amqp.connect('amqp://localhost');

	// 2 - Create new channel (lightweight session on that connection)
	const channel_one = await connection.createChannel();

	// 3 - Create the exchange (named "logExchange", type "direct")
	await channel_one.assertExchange('logsExchange', 'direct');

	// 4 - Create the queue (named "InfoQueue")
	const que_one = await channel_one.assertQueue('WarningAndErrorQueue');

	// 5 - Bind the queue to the exchange with routing key "warnign anf error"
	await channel_one.bindQueue(que_one.queue, 'logsExchange', 'Warning');
	await channel_one.bindQueue(que_one.queue, 'logsExchange', 'Error');

	// 6 - Start consuming messages from the queue
	channel_one.consume(que_one.queue, (msg) => {
		// Parse message content (assuming JSON)
		const data = JSON.parse(msg.content);
		console.log(data);

		// Acknowledge message so RabbitMQ removes it from the queue
		channel_one.ack(msg);
	});
}

consumeMessages();
