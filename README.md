# A Robot --- Delivery Simulation
A console-based JavaScript project inspired by Chapter 7 of Eloquent JavaScript, simulating automated parcel delivery across a village.
## Goal
Deliver all parcels to their destinations while eliminating unnecessary movements.
## Development approach phases
- Phase 1 — Requirements analysis: Define the goal, delivery rules, constraints and criteria.
- Phase 2 — System design: Design the road graph, parcel structure, village state and simulation engine.
- Phase 3 — Pseudocode: Plan movement, parcel delivery, simulation loops and route-finding algorithms before coding.
- Phase 4 — Building the village: Represent bidirectional roads using an adjacency list and buildGraph().
- Phase 5 — Managing village state: Implement VillageState and immutable movement, transport and delivery operations.
- Phase 6 — Simulation engine: Implement runRobot(), random movement and random parcel generation; test different workloads.
- Phase 7 — Intelligent robot strategies (paused): Fixed-route strategy introduced; routeRobot(), BFS and goal-oriented strategies remain unfinished.
- Phase 8 — Testing and optimisation: Compare strategies, test edge cases and improve efficiency.
- Phase 9 — Documentation and GitHub: Refactor, finalise documentation and publish the completed project.
## JavaScript concepts implemented
- Graphs and adjacency lists: Represent connected village locations.
- Object.keys(): Retrieve village locations.
- Classes and static methods: Manage state and generate random parcels.
- map() and filter(): Transport parcels and remove delivered ones.
- Immutability: Return new states without modifying previous states.
- Higher-order functions: Pass robot strategies into the simulation engine.
- Loops and randomness: Automate movements and parcel generation.
## Project status
- Phases 1--6 completed; random delivery simulations tested successfully.
- Paused at Phase 7: implementing routeRobot().
- Pending: BFS, goal-oriented strategies, optimisation and final testing.
- Revision planned: JavaScript fundamentals through smaller projects.
## Run locally
`node robot.js` 
