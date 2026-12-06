const { checkToolCall } = require("../app.js");
const assert = require("assert");
assert.equal(checkToolCall({tool:"search",action:"read"}).decision,"allow");
assert.equal(checkToolCall({tool:"wallet",action:"transfer",amount:10}).decision,"review");
assert.equal(checkToolCall({tool:"wallet",action:"transfer external",amount:10}).decision,"block");
console.log("3/3 passed");
