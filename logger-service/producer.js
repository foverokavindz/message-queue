const amqp = require('amqplib');
const config = require('./config');
// step 1 - Connect to rabit mq server
// step 2 - Creatre new Connection on that channel
// Step 3 - create the exchange
// Step 4 - Publish the message to the exchnage with a routing key

class Producer {
	channel;

	async createChannel() {
		const connection = await amqp.connect(config.rabbitMQ.url);
		this.channel = await connection.createChannel();
	}

	async publishMessage(routingKey, message) {
		if (!this.channel) {
			await this.createChannel();
		}
		const exchangeName = config.rabbitMQ.exchangeName;

		// create exchnage for message routing - this should done from the start of the application
		await this.channel.assertExchange(exchangeName, 'direct');

		const logDetails = { logType: routingKey, message, date: new Date() };

		await this.channel.publish(exchangeName, routingKey, Buffer.from(JSON.stringify(logDetails)));

		console.log(`Message published to exchange ${exchangeName} with routing key ${routingKey}`);
	}
}

module.exports = Producer;
