const riskyWords = ["delete", "transfer", "send", "pay", "approve", "deploy", "mint", "burn", "withdraw"];
function checkToolCall(call) {
  const text = `${call.tool || ""} ${call.action || ""} ${call.target || ""}`.toLowerCase();
  const hits = riskyWords.filter(w => text.includes(w));
  const external = /https?:\/\//.test(text) || text.includes("external");
  const score = hits.length * 25 + (external ? 20 : 0) + (call.amount > 0 ? 15 : 0);
  const decision = score >= 50 ? "block" : score >= 25 ? "review" : "allow";
  return { decision, score, hits, external, proof: { tool: call.tool || "", action: call.action || "", decision, score } };
}
if (typeof module !== "undefined") module.exports = { checkToolCall };
