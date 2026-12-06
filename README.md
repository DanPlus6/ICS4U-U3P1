# **Unit 3 Project: Particle Simulation**

# Project Overview

Our project is a 2D particle simulation displayed on an HTML5 **Canvas**. Users can select objects from an **Inventory** and place them into the simulation. Once placed, these objects exist in the simulation world, where they can interact with particles and with other objects.

The project is organized into separate responsibilities:

- **Inventory** **and Items**: represent the objects and tools the user can select.  
- **Entities**: represent actual objects that have been placed into the simulation world.  
- **Particles:** represent moving or visual effects that are emitted by entities or other simulation events.  
- **Core Systems:** manage updating, object lifecycles, spatial organization, and rendering.  
- **Input and control:** convert user actions into simulation actions.

**Items** and **Entities** are two separate inheritance hierarchies. An Item is an inventory entry that the user selects, while an Entity is the actual object created in the simulation when a SpawnItem is used. For example, selecting a Campfire SpawnItem creates a Campfire Entity on the Canvas. The inventory item and the placed campfire are not the same object.

The design should use **abstract classes** where they provide **shared** properties or behaviour for subclasses. Abstract classes should not be instantiated directly when they represent a general category rather than a complete object. **Interfaces** should be used **selectively**, only when they define a useful capability or contract shared by different classes. We should avoid creating interfaces for **every individual behaviour** without a clear need.

## ---

# Milestones and Progress Plan:

*Estimated project due date: **Dec. 16th***

- Finish the lowest-level interfaces and foundational abstractions by Dec. 7th  
- Finish the real-space layer by Dec. 10th

Can be adjusted\!

## ---

# Team Responsibilities and Planned Features

### Ryan:

#### 	Campfire and Smoke

- A **Campfire** is a **placeable Block Entity**  
- Campfires snap to the simulation grid when placed  
- Campfires cannot overlap other placed objects on the 2D Canvas  
- An **active** Campfire **emits Smoke particles** at regular intervals  
- The Campfire can **block** and **redirect** particle **trajectories**  
- The Campfire owns a separate **particle-emission component**  
  - Responsible for keeping track of how many simulation **ticks** have passed and when the next Smoke particle should be emitted  
  - Emission component implements the update contract because its emission timer must be advanced by the simulation. The Campfire itself does not need to be updated every frame solely to count down the emission interval.  
- When a Smoke particle is emitted, its starting **position** and **direction** are based on the Campfire’s **current position**. This means that if the Campfire is moved, future Smoke particles are emitted from its **new position**.  
- Smoke can **pass** through certain objects, such as compatible **Food.**  
- Smoke can **interact** with **Steak** and contribute to its **cooking progression.** Smoke does not necessarily interact with every Food type.  
- When Smoke reaches an **obstructing** Block, it can become **stationary** beneath the obstruction and accumulate there. These accumulated particles cannot be redirected while in this stationary state.  
- Stationary Smoke gradually dissipates after a set amount of time.

#### 	Steak and Cooking Particles

- **Steak** is a **placeable Food Entity**  
- Steak can be **cooked** through **contact** with Smoke particles from a Campfire.  
- Steak accumulates **cooking exposure** while **colliding** with Smoke particles.  
- Steak transitions from **raw** to **cooked. There is no burnt state in the planned version.**  
- While Steak is cooking, it continuously **emits** visual **cooking particles.**  
- The **appearance** of the cooking particles can change to reflect Steak’s current **cooking state.**  
- These cooking particles are **visual effects**  
  - Separate from the Smoke particles that interact with Steak and cause it to cook

### Ian:

- **Flint and Steel:** a **tool** that can **turn on** a Campfire  
- **Enchanting Table:** a possible additional feature described in the Idea Section below  
  - Implementation not yet confirmed

### David:

#### Fire Extinguisher

- The **Fire Extinguisher** is a **ToolItem,** not a **placed Entity.**  
- It implements the **interaction** capability but does not implement the **collision** capability**.**  
- The user can use it to **turn off** a Campfire.  
- The planned particle-based behaviour is for the extinguisher to emit **Foam** particles. The Foam particles, rather than the ToolItem itself, take part in the simulation’s particle collision/interaction behaviour.

#### Low-Level Design and Implementation

## ---

# Additional Ideas Section

## Side Notes:

- Possible controller implementation  
- [Index.ts](http://Index.ts)  
  - [RyanController.ts](http://RyanController.ts)  
    - RyanController.ts  
  - [IanController.ts](http://IanController.ts)  
    - IanController.ts  
  - [DavidController.ts](http://DavidController.ts)  
    - [ModelDavid.ts](http://ModelDavid.ts)  
- window.requestAnimationFrame() 

## ---

## Glossary/Definitions:

NOTE: **bold** is a class, **\*bold-with-asterisk** is an interface, **“quotation”** is just a term we use

**“Bottom~~\-~~\-level” / “Lowest-level”**

- will never be directly used  
- Bottom hierarchy class/interface that’s always inherited/implemented for higher objects (e.g. **\*Interactable**, **\*Collideable**, **\*Entity**)

“**Queen-level**” / “**2nd-highest-level**”

- will usually never be directly used  
- 2nd-highest level hierarchy class/interface that will be inherited/implemented by top-level ~~objects~~ objects/classes (e.g **Food**, **FoodItem**, **ToolItem**, 

“**Top~~\-~~\-level**” / “**King-level**”

- directly used  
- Highest level in hierarchy  
- May implement “**queen level**” interfaces/classes (e.g **Steak** is-a **Food** and can-do 

**Inventory** 

- Singleton class that holds the items

**Item** 

- Lowest-level class for anything held by the **Inventory**

**SpawnItem**

- Is-a **Item**  
- “spawn eggs” for objects, not the actual real-space objects

**ToolItem**

- Is-a **Item**  
- can interact, is not collideable, does not get “spawned” into real-space  
- e.g fire extinguisher, drag on screen, disappear on mouse lift

**FireExtinguisher**

- Class, child of **ToolItem**, has particle spawner interface

**Input manager** 

- receives input (map of key as string to boolean meaning if pressed)

**\*Updateable**

- Contract that is implemented by every game element all that is ticked/updated every fps  
- E.g a campfire is not ticked per frame, but the particle spawner on top of it does

**GameLoop**

- Singleton  
- Updates all **Updateable** (update everything per FPS)

**Spatial grid** (class) (holds all interactable/collideable game objects, cares about collision and interaction)  
**ObjectPool** (class) (holds all real-space-layer objects, cares about existence so unused entities can be reset to create new entities)  
**Food** (class)

- 

**RealParticle** (class) (particle that implements *Interactable* may have collision or cook food on contact)

- **View only layer**  
  - **Canvas (class)** (HTML5 Canvas)  
  - **Renderable stuff** (does not have to be interactable)  
  - **Particle pool**  
    - **Particles (class)** (not interactable, does not implement *Interactable*)  
    - **Particlemanager**	  
- Base interfaces are contracts for only specific functions, but there should be “super interfaces” (or abstract classes) that implement multiple interfaces as there are various game elements that need multiple interfaces  
  - E.g Steak is-a **Food** (which is-a **Entity** (which implements Updateable)) and can-do **Interactable**, **Collideable**

**index**.ts  

- main script that is included by only html page

**ControlMapper**.ts

- maps input to control actions (Record\<string,bool\>)

**InputManager**.ts 

- manages/receives player control input (redundant?)

**Canvas**.ts 			

- game canvas (holds HTML5 Canvas)

**GameLoop**.ts   		

- class (may not have to be) for managing updating the game (loop)

**ObjectPool**.ts  		

- abstract class for creating pools for game-objects (e.g players, entities, particles)

**SpatialGrid**.ts

- spatial grid for containing bottom "real-space layer" game objects for collision checking

**Updateable**.ts 

- contract for updateable game objects (e.g particles, player, walls) for managers

**Collideable**.ts 

- contract for collideable game objects

**CollisionManager**.ts 

- class (could be singleton) for managing collision between objects

**Entity**.ts 

- class for defining "entities," base real-space objects

**EntityManager**.ts

- class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)

**Kinematic2D**.ts

- contract for 2d kinematic quantities for real-space game objects (should be entities) (x,y, velocity, theta)

**ParticleManager**.ts 

- class (could singleton?) for managing particles spawning and pooling

**Particle**.ts   		

- class for defining particles (top view layer, no interaction)

**AssetLoader**.ts 

- class (could singleton or just a function) managing asset loading, mostly used at start to make sure needed assets are loaded

**Render2DData.ts**

- contract for 2d renderable element quantities

**Renderable**.ts  	

- interface for renderable element (does not matter layer)

**Sprite**.ts

- a renderable element for images

**CONFIG**.ts   		

- global static const and literal configs (e.g FPS \= 120\)

**randomInt**.ts

- generate random integers

# 

## Design by Layer:

- **Outside-of-space**  
  - **Inventory (items and how many you have)**   
    - **Item (held by inventory) (class)**  
      - **SpawnItem** (class) (“spawn eggs” for objects, not the actual real-space objects)  
      - **ToolItem** (class) (can interact, is not collideable, does not get “spawned” into real-space) (e.g fire extinguisher, drag on screen, disappear on mouse lift)  
        - **FireExtinguisher** (class) (child of ToolItem, has particle spawner interface)  
  - **Input manager** (receives input (map of key as string to boolean meaning if pressed)  
  - **Game loop (singleton?)**  
    - **Ticks all Updateable (update everything every fps)**  
    - **Updateable (class) (is this needed) (all game elements that are updated every tick/frame)**  
- **Real space layer**  
  - **Spatial grid** (class) (holds all interactable/collideable game objects, cares about collision and interaction)  
  - **ObjectPool** (class) (holds all real-space-layer objects, cares about existence so unused entities can be reset to create new entities)  
    - **Food** (class)  
    - **RealParticle** (class) (particle that implements *Interactable* may have collision or cook food on contact)  
- **View only layer**  
  - **Canvas (class)** (HTML5 Canvas)  
  - **Renderable stuff** (does not have to be interactable)  
  - **Particle pool**  
    - **Particles (class)** (not interactable, does not implement *Interactable*)  
    - **Particlemanager**	  
- Base interfaces are contracts for only specific functions, but there should be “super interfaces” (or abstract classes) that implement multiple interfaces as there are various game elements that need multiple interfaces  
  - E.g Steak is-a **Food** (which is-a **Entity** (which implements Updateable)) and can-do **Interactable**, **Collideable**

## Design by Folder Structure:

src/  
├── **index**.ts  

- main script that is included by only html page

├── control  
│   ├── **ControlMapper**.ts

- maps input to control actions (Record\<string,bool\>)

│   └── **InputManager**.ts 

- manages/receives player control input (redundant?)

├── core     // core engines (for entire game and not specific stuff)  
│   ├── **Canvas**.ts 			

- game canvas (holds HTML5 Canvas)

│   ├── **GameLoop**.ts   		

- class (may not have to be) for managing updating the game (loop)

│   ├── **ObjectPool**.ts  		

- abstract class for creating pools for game-objects (e.g players, entities, particles)

│   ├── **SpatialGrid**.ts

- spatial grid for containing bottom "real-space layer" game objects for collision checking

│   └── **Updateable**.ts  		// contract for updateable game objects (e.g particles, player, walls) for managers

├── entities    			// bottom/real-space layer stuff  
│   ├── **Collideable**.ts 

- contract for collideable game objects

│   ├── **CollisionManager**.ts 

- class (could be singleton) for managing collision between objects

│   ├── **Entity**.ts 

- class for defining "entities," base real-space objects

│   ├── **EntityManager**.ts

- class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)

│   ├── **Kinematic2D**.ts

- contract for 2d kinematic quantities for real-space game objects (should be entities) (x,y, velocity, theta)

│   └── **ParticleManager**.ts 

- class (could singleton?) for managing particles spawning and pooling

├── graphics    		// rendering related stuff, (NOT restricted to top view layer)  
│   ├── **Particle**.ts   		

- class for defining particles (top view layer, no interaction)

│   ├── **AssetLoader**.ts 

- class (could singleton or just a function) managing asset loading, mostly used at start to make sure needed assets are loaded

│   ├── **Render2DData.ts**

- contract for 2d renderable element quantities

│   ├── **Renderable**.ts  	

- interface for renderable element (does not matter layer)

│   └── **Sprite**.ts

- a renderable element for images

└── utils      		stateless functions (for sharing, decoupling & simplify responsibility)

- OPTIONAL: Move from credit card if needed (e.g. StrtoInt)

│   ├── **CONFIG**.ts   		

- global static const and literal configs (e.g FPS \= 120\)

│   └── **randomInt**.ts

- generate random integers                   

Item (abstract)  
SpawnItem (abstract)  
│   ├── FoodSpawnItem  
│   └── BlockSpawnItem  
└── ToolItem (abstract)  
    └── FireExtinguisher

Entity (abstract)  
├── Food (abstract)  
│   └── Steak  
└── Block (abstract)  
    └── Campfire

RealParticle (abstract)  
├── SmokeParticle  
└── FoamParticle

Particle (abstract, visual-only)  
└── CookingParticle

## Project Description:

An “**Inventory”** holds all available “**Items**. Items are renderable to be placed onto a “**Canvas”**, where they coexist and interact with other Items and “**Particles”**.

Each Item occupies a defined area and has a position and dimensions on the Canvas. Item can be repositioned by clicking and dragging them with a cursor. The Canvas manages the placement and positioning of Item and provides the environment in which the simulation operates.

Item can interact with particles through different behaviours. Some Item continuously emit particles, while others only produce particles when specific collision or interaction conditions are met.

“**Entities**” can occupy space, detect collisions, and respond to interactions with particles. Depending on their type, they may allow particles to pass through, block their movement, or redirect their trajectories.

“**Items”** are a type of entity. They share common properties and behaviours through an extensible inheritance hierarchy. Specialized Items can implement additional interfaces to support specific capabilities independently. This allows new object types and particle interactions to be incorporated without modifying the core simulation.

Food is a type of Item that can interact with particles but cannot block or redirect their trajectories. Food can detect collisions with particles and respond to specific particle types.

Some foods are cookable and can change their state depending on the cumulative duration of exposure to certain particles. For example, food exposed to smoke particles may gradually progress through different cooking states. Only foods designated as cookable can undergo these state changes.

Blocks are another type of Item. Unlike Food, Blocks can interact with particles in ways that affect their movement. Depending on their configuration, Blocks can block, redirect, and collide with particles.

Blocks can also emit particles. Their emission behaviour depends on the specific type of Block.

Tools are another type of Item that can emit particles, and can interact with particles, but cannot be placed. Tools can detect collisions with particles

Steak is a type of Food that is cookable. When Steak collides with smoke particles, it accumulates exposure time and can transition between cooking states. However, Steak does not block or redirect smoke particles, allowing them to continue along their original trajectories.

Campfire is a type of Block that continuously emits smoke particles at regular time intervals. Smoke particles are emitted vertically upwards relative to the Campfire’s current position on the Canvas.

The Campfire continues emitting particles at regular intervals as long as it is active. Its emission position and direction are determined by its current position on the Canvas, ensuring that newly emitted particles originate from the Campfire’s updated location when it is repositioned. 

Fire extinguisher is a type of Tool that can emit foam particles when a button is pressed. When the foam particles collides with the campfire, the campfire will turn off.

Particles are independent entities within the simulation that can be emitted by Item or other simulation mechanisms. Each particle occupies a position in 2D space and can possess properties such as velocity, acceleration, size, and lifetime. Different particles can exhibit different movement patterns, visual appearances, and interaction behaviours. Particles can interact with Item and, where applicable, other particles. Their behaviours are managed through a common particle abstraction, allowing additional particle types and simulations to be incorporated without modifying the underlying simulation framework.

Smoke particles are a specialized type of Particle emitted by Campfires. They travel vertically upwards and can interact with other Item within the simulation.

When Smoke particles collide with cookable Food, they contribute to its accumulated cooking exposure. However, Smoke particles do not change their own trajectory or state as a result of this interaction. They continue moving according to their existing behaviour.

When a Smoke particle encounters a Block obstructing its upward trajectory, it becomes stationary beneath the obstruction. This behaviour also occurs when its trajectory is only partially obstructed. Stationary Smoke particles gradually accumulate beneath the Block, creating an increasingly dense visual cloud. Each accumulated particle eventually dissipates after a predetermined period of time.

Certain foods can emit particles as they undergo cooking. Particle emission occurs continuously while the food is cooking, with the emitted particles’ visual appearance depending on the food’s current cooking state.

For example, Steak continuously emits cooking-related particles while cooking. As Steak transitions between cooking states, the visual appearance of its emitted particles changes accordingly. These particles are distinct from the Smoke particles emitted by Campfires.