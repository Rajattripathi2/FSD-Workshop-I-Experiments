// Import the EventEmitter class from the built-in events module
const EventEmitter = require('events');

// --- Part 1: Custom EventEmitter for 'greet' and 'exit' ---
const customEmitter = new EventEmitter();

// Register a listener for the 'greet' event
customEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Register a listener for the 'exit' event
customEmitter.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

// Emit the 'greet' and 'exit' events
customEmitter.emit('greet', 'Student');
customEmitter.emit('exit', 0);

// --- Part 2: DOM-like Event Handling ('click') ---
const button = new EventEmitter();

// Register two click listeners
button.on('click', () => {
  console.log('Listener 1: button clicked');
});

button.on('click', () => {
  console.log('Listener 2: update interface');
});

// Emit the 'click' event to invoke both listeners
button.emit('click');

// --- Part 3: Event Loop Visualization ---
console.log('1. Synchronous start');

setTimeout(() => {
  console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
  console.log('4. setImmediate callback');
});

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

console.log('5. Synchronous end');

