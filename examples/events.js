const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

emitter.on('ping', () => {
  console.log('pong');
});

emitter.emit('ping');
emitter.emit('ping');
