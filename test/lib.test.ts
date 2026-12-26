import assert from "node:assert/strict";
import { test } from "node:test";
import { answer } from "../lib/answers.ts";
import { parseReply } from "../lib/chat.ts";
import { escapeHtml } from "../lib/html.ts";
import { skyFor } from "../lib/weather.ts";

test("tool questions name the projects", () => {
  assert.match(answer("have you used stripe")!.text, /Talkvane, Dental clinic automation and Houdini Tickets/);
  assert.match(answer("do you know react native?")!.text, /React Native is part/);
  assert.match(answer("next js")!.text, /Next\.js/);
  assert.match(answer("postgres")!.text, /Transaction pipeline/);
});
test("topics open the right app, unknowns return null", () => {
  assert.equal(answer("are you available?")!.app, "contact");
  assert.equal(answer("How do you stop double-bookings?")!.app, "ticketrush");
  assert.equal(answer("what are the next steps of our plan"), null);
  assert.equal(answer("quantum physics"), null);
});
test("app tag is split off, even half-arrived, and unknown apps are dropped", () => {
  assert.deepEqual(parseReply("Hello.\n[[open: ticketrush]]"), { text: "Hello.", app: "ticketrush" });
  assert.deepEqual(parseReply("Hello.\n[[ope"), { text: "Hello.", app: undefined });
  assert.equal(parseReply("Hi [[open: rootkit]]").app, undefined);
});
test("visitor text cannot become email markup", () => {
  assert.equal(escapeHtml(`<a href="x">'&`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
});
test("weather codes", () => {
  assert.deepEqual([0, 2, 3, 45, 61, 75, 81, 86, 95].map(skyFor), ["clear", "partly", "cloudy", "fog", "rain", "snow", "rain", "snow", "storm"]);
});
