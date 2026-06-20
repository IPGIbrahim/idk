const message = "Hello World";

console.log(message);

if (typeof document !== "undefined") {
  document.body.textContent = message;
}
