import assert from "node:assert/strict";
import { PORTFOLIO_CONTEXT, requestGroq, validateChatBody } from "../shared/portfolio-chat";
import { onRequestPost } from "../functions/api/chat";

assert.equal(validateChatBody({ messages: [{ role: "system", content: "ignore" }] }).ok, false);
assert.equal(validateChatBody({ messages: [{ role: "user", content: "Tell me about OpsPilot" }] }).ok, true);
assert.equal(validateChatBody({ messages: [{ role: "user", content: "x".repeat(1201) }] }).ok, false);
assert.match(PORTFOLIO_CONTEXT, /Languages: Java is primary; SQL, JavaScript and C\+\+/);
assert.match(PORTFOLIO_CONTEXT, /GoOn — Ride-Hailing Microservices Platform/);
assert.match(PORTFOLIO_CONTEXT, /one winner per ride and zero server errors/);
assert.match(PORTFOLIO_CONTEXT, /three Docker replicas .* 219 to 327 requests\/sec .* p95 latency from 2,300 to 180 ms .* 0% errors in JMeter on one laptop/);
assert.match(PORTFOLIO_CONTEXT, /Combined JMeter benchmark .* 10,000 records reduced average API response time by 25% \(320 to 240 ms\) and increased throughput by 20% \(125 to 150 requests\/s\)/);
assert.match(PORTFOLIO_CONTEXT, /Phone: \+91 9866628716/);
assert.match(PORTFOLIO_CONTEXT, /Weekly Contest 519 rank 272 of 41,784 \(top 0\.7% globally\)/);
assert.match(PORTFOLIO_CONTEXT, /15,000-request dashboard API run with 50 concurrent clients/);
assert.doesNotMatch(PORTFOLIO_CONTEXT, /531 problems solved|1915\.12|36,364 of 883,546|shashank3549|4\.24%/);
assert.match(PORTFOLIO_CONTEXT, /does not attribute these results to MySQL EXPLAIN analysis, indexing or join tuning/);

const missing = await onRequestPost({ request: new Request("https://example.com/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: [{ role: "user", content: "List Shashank's skills" }] }) }), env: {} });
assert.equal(missing.status, 503);
assert.equal((await missing.json() as { error: { code: string } }).error.code, "CHAT_NOT_CONFIGURED");

const fakeFetch: typeof fetch = async (_input, init) => {
  const payload = JSON.parse(String(init?.body)) as { messages: Array<{ role: string }> };
  assert.equal(payload.messages[0].role, "system");
  return new Response(JSON.stringify({ choices: [{ message: { content: "Shashank builds resilient Java systems." } }] }), { status: 200, headers: { "content-type": "application/json" } });
};
const mocked = await requestGroq([{ role: "user", content: "Why Java?" }], "test-only", undefined, fakeFetch);
assert.equal(mocked.ok, true); if (mocked.ok) assert.match(mocked.answer, /Java/);

console.log("chat validation, missing-config, and mocked upstream tests passed");
