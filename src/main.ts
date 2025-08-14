import { app } from "./graph";
import type { GraphState } from "./graph";

async function run() {
  const initial: GraphState = {
    messages: ["User: Hello"],
    turn: 0,
  };

  console.log("Starting LangGraph quickstart...");

  let prevNode: string | null = null;
  let currentState: GraphState = { ...initial };

  // STreams updates and shows transitions
  for await (const chunk of await app.stream(initial, { streamMode: "updates" })) {
    for (const [node, update] of Object.entries(chunk)) {
      // Partial update changes
      const u = update as Partial<GraphState>;
      if (u.messages) currentState.messages = currentState.messages.concat(u.messages);
      if (typeof u.turn === "number") currentState.turn = u.turn;

      if (prevNode) {
        console.log(`Transition: ${prevNode} → ${node}`);
        console.log("Current state:", currentState);
      }

      prevNode = node;
    }
  }

  console.log("--- final messages ---");
  for (const msg of currentState.messages) {
    console.log(msg);
  }
  console.log("Done.");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
