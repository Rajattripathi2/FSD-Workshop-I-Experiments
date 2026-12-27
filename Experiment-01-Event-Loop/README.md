# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom EventEmitter for `greet` and `exit`, simulate DOM-like `click` event handling, and visualize the Node.js event loop using `process.nextTick()`, `setTimeout()`, and `setImmediate()`.

## Steps to Run
1. Open terminal in `Experiment-01-Event-Loop`
2. Run `node event-demo.js`

## Result
Synchronous code executes first, followed by `process.nextTick()`, and then `setTimeout(0)` / `setImmediate()` (whose relative order may vary from the main module).
