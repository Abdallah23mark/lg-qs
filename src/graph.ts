import { StateGraph, START, END } from "@langchain/langgraph";

export interface GraphState {
  messages: string[];
  turn: number;
}

const workflow = new StateGraph<GraphState>({
  channels: {
    messages: {
      reducer: (curr, update) =>
        curr.concat(Array.isArray(update) ? update : [update]),
      default: () => [],
    },
    turn: { default: () => 0 },
  },
});

// Node A mock model
async function nodeA(state: GraphState) {
  const reply = `Mock model reply #${state.turn + 1}`;
  return { messages: [reply], turn: state.turn + 1 };
}

// Node B router no state change
function nodeB(_state: GraphState) {
  return {};
}

// Conditional routing stops on 3 replies
function routeFromB(state: GraphState) {
  return state.turn < 3 ? "A" : END;
}

workflow
  .addNode("A", nodeA)
  .addNode("B", nodeB)
  .addEdge(START, "A")
  .addEdge("A", "B")
  .addConditionalEdges("B", routeFromB);

export const app = workflow.compile();
