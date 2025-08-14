## How to run:
'npm install'
'npm run dev'

## What the state and edges do:
State is a object with two channels `messages` and `turn` , the graph starts at `START => A => B` where Node A is generating a messgae and incrementing turn,
while Node B works as a router conditionally, when the `routeFormB` edge loops back to A for 3 turns it then goas to `END` all while state updates
are streaned and shown as node transitions and messages, showcasing data tracked and workflow's progression.
as a 