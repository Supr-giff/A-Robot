const roads = [
    "Alice's House - Bob's House",
    "Alice's House - Cabin",
    "Alice's House - Post Office",
    "Bob's House - Town Hall",
    "Daria's House - Ernie's House",
    "Daria's House - Town Hall",
    "Ernie's House - Grete's House",
    "Grete's House - Farm",
    "Grete's House - Shop",
    "Marketplace - Farm",
    "Marketplace - Post Office",
    "Marketplace - Shop",
    "Marketplace - Town Hall",
    "Shop - Town Hall"
]
/*
console.log(roads);
console.log(`Total of ${roads.length} roads`);
*/

// using `split()` method to divide a string into an array if substrings
/*
const road = "Alice's House - Bob's House";
console.log(road.split("-"));
*/
// array destructuring
/*
for ( const road of roads ) {
    const [from, to ] = road.split("-");
    console.log(from);
}
 */

// creating the graph object
function buildGraph(roads) {
    const graph = {};

    function addEdge(from, to) {

        if ( graph[from] ) {
            graph[from].push(to);
        } else {
            graph[from] = [to];
        }
    }
    for (const road of roads) {
        const [from, to] = road.split("-")
            .map(location => location.trim());

        // Check whether from already exists in graph
        // Check to already exists in graph
        addEdge(from, to);
        addEdge(to, from);
    }

    return graph;
}

const roadGraph = buildGraph(roads);
console.log(roadGraph);

//console.log(Object.keys(roadGraph));

const directNeighboursOfAliceHouse = roadGraph["Post Office"];
console.log(directNeighboursOfAliceHouse);

console.log(Object.keys(roadGraph).length);


// Phase 5: Managing VillageState
class VillageState {
    constructor(place, parcel) {
        this.place = place;
        this.parcel = parcel;
    }

    move(destination) {
        // Destination is not directly connected
        if( !roadGraph[this.place].includes(destination) ) {
            return this;
        } else {
            const updatedParcel = this.parcel.map(parcel => {
                if ( parcel.place === this.place ) {
                    return {
                        place: destination,
                        address: parcel.address
                    };
                } else {
                    return parcel;
                }
            });

            const remainingParcels = updatedParcel.filter(parcel => {
                if (parcel.place !== parcel.address ) {
                    return true;
                } else {
                    return false;
                }

            });
            return new VillageState(destination, remainingParcels);
            //console.log(remainingParcels);
            //console.log(updatedParcel);
            /*
            console.log("After transportation:", updatedParcel);
            console.log("After filtering:", remainingParcels);
             */
        }
    }

    static random(parcelCount = 5) {
        const parcel = [];
        const locations = Object.keys(roadGraph);

        for ( let i = 0; i < parcelCount; i++ ) {
            const address = randomPick(locations);
            let place;

            do {
                place = randomPick(locations);
            } while ( place === address );
            parcel.push({place, address});
        }

        return new VillageState("Post Office", parcel);
    }
}

const initialState = new VillageState("Post Office", [
        { place: "Post Office", address: "Alice's House" },
        { place: "Cabin", address: "Town Hall" }
    ]
);

console.log(initialState);
/*
console.log(initialState.move("Cabin") === initialState);
initialState.move("Marketplace");
 */
initialState.move("Alice's House");

const newState = initialState.move("Alice's House");
console.log("Original state:", initialState);
console.log("Updated state:", newState);

/*
// Test 2
console.log(initialState === newState);
console.log(initialState.parcel === newState.parcel);
console.log(initialState.parcel.length);
console.log(newState.parcel.length);

// Test 3
const invalidState = initialState.move("Cabin");

console.log(invalidState === initialState);
console.log(invalidState.place);
console.log(invalidState.parcel.length);

// Test 4
const state2 = newState.move("Cabin");
const state3 = state2.move("Alice's House");
const state4 = state3.move("Bob's House");
const state5 = state4.move("Town Hall");

console.log(state2);
console.log(state3);
console.log(state4);
console.log(state5);
*/

function runRobot(state, robot, memory) {
    let turn = 0;

    while ( state.parcel.length > 0 ) {
        const action = robot(state, memory);
        state = state.move(action.direction);
        memory = action.memory;
        turn++;

        console.log(`Moved to ${state.place}`);
    }
    console.log(`Done in ${turn} turns`);
}

function randomPick(array) {
    const index = Math.floor(Math.random() * array.length);
    return array[index];
}
//console.log(randomPick(roadGraph["Post Office"]));

function randomRobot(state) {
    return {
        direction: randomPick(roadGraph[state.place])
    };
}
//console.log(randomRobot(initialState));
//runRobot(initialState, randomRobot, []);

//console.log(VillageState.random(5));
runRobot(VillageState.random(10), randomRobot, []);

// Defining a fixed delivery route
const mailRoute = [
    "Alice's House",
    "Cabin",
    "Alice's House",
    "Bob's House",
    "Town Hall",
    "Daria's House",
    "Ernie's House",
    "Grete's House",
    "Shop",
    "Grete's House",
    "Farm",
    "Marketplace",
    "Post Office"
];