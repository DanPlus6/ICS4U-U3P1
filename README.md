# **Unit 3 Project: Particle Simulation**

# Project Overview

Our project is a 2D sandbox game--an online playground/simulation where the user can interact with various items. Users can select objects from an **Inventory** and place them into the simulation. Once placed, these objects exist in the simulation world, where they can interact with particles and with other entities and objects.

## Design Goals

- Application is **optimized**  
  - E.g reuse code for 2D tower defense game project  
- Application is **modular**  
  - Project is easy to collaborate on (focus case: collaborators have access to codebase)  
  - Code easy to be reused for future projects with minimal rewrite

# Project Design

The project is organized into separate responsibilities:

- **Inventory** **and Items**: represent the objects and tools the user can select.  
- **Entities**: represent actual objects that have been placed into the simulation world.  
- **Particles:** represent moving simulation effects or visual-only effects that are emitted by entities or other simulation events.  
- **Core Systems:** manage updating, object lifecycles, spatial organization, collision/interaction coordination, and rendering.  
- **Input and control:** convert user actions into simulation actions.

Architectural Principles:

- **Items** and **Entities** are two **separate inheritance hierarchies**. An Item is an inventory entry that the user selects, while an Entity is the actual object created in the simulation when a SpawnItem is used. For example, selecting a Campfire SpawnItem creates a Campfire Entity on the Canvas. The inventory item and the placed campfire are not the same object.

- **Use abstract classes for shared state and implementation.** A general category such as Item, Entity, Food, or Block should be abstract when it is not intended to be instantiated directly. Concrete subclasses represent usable objects.  
    
- **Interfaces** should be used **selectively**, only when they define a useful capability or contract shared by different classes. We should avoid creating interfaces for every individual method or class. A class may combine capabilities when it needs them.

- **Keep responsibilities separate.** In particular, **EntityManager** manages entity lifecycle, while **ObjectPool** handles reuse; visual-only particles are separate from simulation particles; and a Campfire’s emission timer belongs to its emission component rather than requiring the Campfire itself to update every frame.

- Gameplay and rendering should be separate. Rendering displays the current state; it should not be responsible for deciding gameplay interactions.

## ---

# Milestones and Progress Plan:

*Estimated project due date: **Dec. 16th***

- Finish the low level abstract classes/contracts by Dec. 9th  
- Finish core game engines by Dec 10th  
- Finish all queen-level stuff by Dec 12th  
- Finish real-space layer implementations by Dec 13th  
- Finish inventory-item-world interaction by Dec 15th  
- Testing, checking with project reqs by Dec 16th  
- Submission 17th

Can be adjusted\!

**Division of Work:**

- **Ryan (Campfire, Smoke, and Steak)**  
  - **Campfire.ts**  
  - **CampfireEmissionComponent.ts implementing Updateable**  
  - **SmokeParticle.ts**  
  - **Steak.ts**  
  - **CookingParticle.ts**   
  - **Entity.ts**  
  - **Food.ts**  
  - **Block.ts**   
  - **Any feature-specific config/helper files**  
- **Ian (FlintAndSteel and EnchantingTable)**  
  - **Item.ts**  
  - **SpawnItem.ts**  
  - **ToolItem.ts**  
  - **FoodSpawnItem.ts**  
  - **BlockSpawnItem.ts**  
  - **FlintAndSteel.ts**  
  - **Inventory.ts (maybe)**  
  - **EnchantingTable.ts (need second feature)**  
  - **EntityManager.ts**  
  - **ObjectPool.ts**   
- **David (Fire Extinguisher and Foam)**   
  - **FireExtinguisher.ts**  
  - **FoamParticle.ts**   
  - **Updateable.ts**   
  - **GameLoop.ts**   
  - **SpatialGrid.ts**  
  - **CollisionManager.ts**  
  - **ParticleManager.ts**   
  - **(low-level design and core elements)**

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
- Food Entities do not need to snap to the simulation grid when placed  
- Food Entities can be repositioned freely by dragging them to a new location on the Canvas

### Ian:

- **Flint and Steel** is a ToolItem that can **turn on** a Campfire  
- **Enchanting Table:** a possible additional feature described in the Idea Section below  
  - Implementation not yet confirmed

### David:

#### Fire Extinguisher

- The **Fire Extinguisher** is a **ToolItem,** not a **placed Entity.**  
- It implements the **interaction** capability but does not implement the **collision** capability**.**  
- The user can use it to **turn off** a Campfire.  
- The planned particle-based behaviour is for the extinguisher to emit **Foam** particles. The Foam particles, rather than the ToolItem itself, take part in the simulation’s particle collision/interaction behaviour.

## ---

# Additional Ideas

**Enchanting Table and Fire Extinguisher**  
A possible extension is to allow an Enchanting Table to interact with the Fire Extinguisher.

- When the Fire Extinguisher interacts with the Enchanting Table, an enchantment effect could be shown using particles.  
- After being enchanted, the Fire Extinguisher could gain the ability to emit more particles (in terms of quantity and the rate of emission)

## ---

# Side Notes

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

# Glossary and Design Terminology

NOTE*: **bold** is a class, **\*bold-w-asterisk** is an interface, **“quotation”** is just a term we use*

## Inheritance terminology

**“Bottom-level” / “Lowest-level”**

- A foundational class or interface that higher-level classes inherit from or implement  
- E.g. **\*Interactable**, **\*Collidable**, **\*Updateable**

“**Queen-level**” / “**2nd-highest-level**”

- An intermediate abstract category or capability that is inherited/implemented by more specialized classes

“**Top-level**” / “**King-level**”

- A concrete class intended to represent an actual object used by the simulation  
- **Steak, Campfire,** or **FireExtinguisher**

“**Game Element**”

- Anything that exists in the game and can be seen by the user  
- Ex: the inventory and its items, campfire (placed down), steak (item), fire particle, smoke particle

## Inventory and item terms

**Inventory** 

- Holds the Items available to the user  
- It may be implemented as a singleton if the project requires one shared inventory instance; this is still an implementation decision

**Item (abstract)**

- Base class for anything held by the Inventory  
- Items describe selectable inventory entries; they are not automatically real-space simulation objects

**SpawnItem (abstract)**

- A type of Item representing a placeable object, similar to a spawn egg  
- It is not the actual real-space object  
- Using a SpawnItem creates a corresponding Entity

**FoodSpawnItem**

- A concrete or further-specialized SpawnItem representing a Food object that can be placed into the simulation.  
- Creates the corresponding Food Entity (e.g. Steak)

**BlockSpawnItem**

- A concrete or further-specialized SpawnItem representing a Block object that can be placed into the simulation  
- Creates the corresponding Block Entity (e.g. Campfire)

**ToolItem (abstract)**

- A type of Item used to interact with the simulation  
- A ToolItem is not placed as a persistent real-space Entity and is not itself part of real-space collision handling  
- Example: user selects/drags a Fire Extinguisher and uses it; the tool interaction ends when the user releases it  
- A toolitem may have an interaction capability without having a collision capability

**FireExtinguisher**

- A concrete ToolItem  
- Used to turn off a Campfire by emitting Foam particles  
- The Fire Extinguisher itself is not a collidable Entity; its emitted Foam particles participate in simulation behaviour

**FlintAndSteel**

- A concrete ToolItem  
- Used to turn on a Campfire

## Entity and real-space terms

**Entity (abstract)**

- Base class for objects that exist in the simulation world.  
- Entities are created by using suitable SpawnItems.  
- An Entity may have position or other real-space state, and may support relevant capabilities.  
- Do not assume every Entity must implement every capability or be updated every frame; those requirements depend on the specific subclass and its behaviour.

**Food (abstract)**

- Abstract Entity category for food objects.  
- Food can respond to compatible particles.  
- Food does not block or redirect particle movement in the planned design.  
- Not every Food type needs to react to every particle or be cookable.  
- Food Entities do not need to snap to the simulation grid when placed.  
- Food Entities can be repositioned freely by dragging them to a new location on the Canvas.

**Steak**

- Concrete Food Entity  
- Can be cooked by compatible Smoke particles  
- Tracks cooking exposure and transitions from raw to cooked  
- Emits visual-only cooking particles while cooking

**Block (abstract)**

- Abstract Entity category for objects that occupy space and can affect particle movement.  
- Specific block subclasses determine theri exact blocking or redirection behaviour.

**Campfire**

- Concrete Block Entity  
- Can be active or inactive  
- When active, emits Smoke at regular intervals  
- Owns a separate particle-emission component that tracks its emission timer and implements the update contract.  
- Can obstruct or redirect particles according to its collision/interaction behaviour.  
- Is placed on the grid and cannot overlap other placed objects under the planned placement rules.

**RealParticle (abstract)**

- Base class for particles that participate in simulation behaviour.  
- RealParticles can move and may collide or interact with Entities.  
- **SmokeParticle** and **FoamParticle**

**SmokeParticle**

- A RealParticle emitted by an active Campfire.  
- Can interact with compatible Food such as Steak.  
- Can pass through some objects, and can become stationary beneath an obstructing Block.  
- Stationary Smoke accumulates visually, cannot be redirected in that state, and eventually dissipates.

**FoamParticle**

- A RealParticle emitted by the Fire Extinguisher.  
- Participates in simulation collision/interaction behaviour.  
- Can interact with a CAmpfire to turn it off.

## Visual-only particle terms

**Particle (abstract, visual-only)**

- Base class for decorative or visual effects that are rendered but do not participate in real-space collision or interaction checks  
- Visual-only particles should not need simulation collision logic

**CookingParticle**

- Visual-only particle emitted by Steak while it is cooking  
- Its appearance may reflect Steak’s cooking state  
- It is separate from Smoke and does not cook Steak

## Input, update, spatial, and rendering terms

**ControlMapper**

- Converts raw input state into higher-level control actions  
- The proposed input representation is a map such as **Record\<string,boolean\>,** where each key indicates whether an input is currently pressed

**InputManager**

- Receives or tracks player input and makes the input state available to the rest of the program  
- Whether it needs to be separate from ControlMapper depends on whether the two have actual distinct responsibilities

**Updateable (interface/contract)**

- Contract for objects or components whose state must advance during simulation updates  
- Example includes moving RealParticles and the Campfire’s particle-emission component  
- A Campfire does not need to implement this contract solely to count down its Smoke emission interval; its emission component can implement it instead  
- Avoid making every Entity Updateable if some Entities have no per-tick behaviour

**GameLoop**

- Coordinates simulation updates and rendering  
- Uses *window.requestAnimationFrame()* to schedule frames  
- Updates registered Updateable objects/components and then renders the current state  
- May be a singleton, but the decision is based on whether the architecture requires exactly one active game loop

**SpatialGrid**

- Organizes relevant real-space objects by their positions  
- Helps identify nearby objects for collision and interaction checks  
- It is an organization/query structure; it does not necessarily need to own the actual collision response logic

**Collidable (interface/contract)**

- Represents the capability or data needed to participate in collision detection  
- Only objects that should physically obstruct or collide with other simulation objects need this capability  
- A ToolItem such as FireExtinguisher does not need it.

**Interactable (interface/contract)**

- Represents the capability to participate in a defined interaction.  
- Interaction is not necessarily the same as physical collision. For example, a ToolItem may be used on a Campfire without itself becoming a collidable real-space object

**CollisionManager**

- Coordinates collision detection and/or collision response between relevant real-space objects.  
- Its exact responsibilities should be defined separately from the SpatialGrid’s role in organizing nearby objects. 

**EntityManager**

- Manages the lifecycle of active Entities, including creation/spawning, removal or deactivation, and returning inactive Entities for reuse.  
- It should coordinate with an ObjectPool rather than duplicate the pool’s object-reuse responsibility 

**ObjectPool (abstract)**

- Abstract base for reusable pools of objects  
- Manages available/inactive instances and provides a way to reuse them instead of repeatedly creating new objects  
- Different object categories may require specialized pools.  
- The pool handles reuse; managers such as EntityManager or ParticleManager decide when objects should be acquired, activated, deactivated, or returned.

**Kinematic2D**

- Proposed contract or component for 2D motion-related data such as position (x,y), velocity, and diretion/angle(theta)  
- Whether this should be an interface, abstract or component remains an open design decision  
- It should only be applied to objects that actually need those motion properties

**ParticleManager**

- Manages particle creation, activation, deactivation, and/or pooling  
- The team still needs to decide whether one manager should handle both RealParticles and visual-only Particles or whether separate managers are clearer

**Canvas**

- Holds or references the HTML5 Canvas used to display the simulation

**Renderable (interface/contract)**

- Represents the ability to provide renderable information or be drawn  
- Rendering capability is independent of whether an object is interactable or collidable

**Render2DData**

- Proposed contract/data structure for 2D rendering information

**Sprite**

- A renderable image-based element

**AssetLoader**

- Load required images or other assets, likely during initialization  
- It may be a class or a simpler function/module depending on the amount of state and coordination required

**CONFIG**

- Holds shared constant configuration values, such as target FPS or simulation settings

**randomInt**

- Stateless utility function for generating random integers

## ---

# Architecture

**Inventory and Input Layer**

- **Inventory** sto res selectable Items  
- **Item** is the abstract base for all inventory entries  
  - **SpawnItem** represents a placeable object and creates an Entity when used  
    - **FoodSpawnItem** creates Food Entities.  
    - **BlockSpawnItem** creates Block Entities.  
  - **ToolItem** represents a tool used to interact with the simulation.  
    - **FireExtinguisher** emits Foam particles to turn off a Campfire.  
    - **FlintAndSteel** turns on a Campfire.  
- **InputManager** recieves/tracks raw input  
- **ControlMapper** translates input state into game actions  
- A tool can be selected and used through input without becoming a persistent Entity in the simulation world

**Real-space simulation layer**

- **Entity** is the abstract base for placed simulation objects  
  - **Food**  
    - **Steak**  
  - **Block**  
    - **Campfire**  
- **RealParticle** is the abstract base for particles that participate in simulation behaviour  
  - **SmokeParticle**  
  - **FoamParticle**  
- Real-space objects may use capabilities such as Collidable, Interactable, Updateably, and Kinematic2D when appropriate  
- The **SpatialGrid** organizes relevant objects to make nearby-object queries more efficient  
- The **CollisionManager** handles the defined collision responsibilities  
- The **EntityManager** manages Entity lifecycle  
- The **ObjectPool** provides reusable inactive instances for the manager to use


**Visual and rendering layer**

- **Particle** is the abstract base for visual-only particles  
  - **CookingParticle**  
- **Renderable, Render2DData, Sprite, AssetLoader,** and **Canvas** support drawing  
- Visual-only particles are rendered but are not added to real-space collision or interaction checks  
- Rendering should display simulation state without taking over gameplay decisions


**Updating and coordination**

- **GameLoop** schedules frames with *window.requestAnimationFrame()*  
- During each frame, it advances the state of registered Updateable objects/components and renders the result  
- Moving RealParticles may need updating  
- The Campfire’s emission component needs updating to track its next emission tick.  
- A Campfire does not need to be updated every frame just because its emission component has a timer.  
- Not every Entity or visual object must automatically implement Updateable; implement it only when that object’s state needs to advance over time


**Important separation of responsibilities**

- **EntityManager:** Entity lifecycle; create, activate, deactivate, remove  
- **ObjectPool:** Reuse inactive object instances  
- **SpatialGrid:** Organize/query nearby real-space objects  
- **CollisionManager:** coordinate collision detection/response  
- **ParticleManager:** Manage particle lifecycle and pooling  
- **GameLoop:** Schedule updates and rendering  
- **Renderable/Rendering classes:** Display visual state

## ---

# Proposed Folder Structure:

src/  
├── index.ts  
│  
├── control/  
│   ├── ControlMapper.ts  
│   └── InputManager.ts  
│  
├── core/  
│   ├── Canvas.ts  
│   ├── GameLoop.ts  
│   ├── ObjectPool.ts  
│   ├── SpatialGrid.ts  
│   └── Updateable.ts  
│  
├── items/  
│   ├── Item.ts  
│   ├── SpawnItem.ts  
│   ├── FoodSpawnItem.ts  
│   ├── BlockSpawnItem.ts  
│   ├── ToolItem.ts  
│   ├── FireExtinguisher.ts  
│   └── FlintAndSteel.ts  
│  
├── entities/  
│   ├── Entity.ts  
│   ├── EntityManager.ts  
│   ├── Food.ts  
│   ├── Steak.ts  
│   ├── Block.ts  
│   ├── Campfire.ts  
│   ├── CampfireEmissionComponent.ts  
│   ├── RealParticle.ts  
│   ├── SmokeParticle.ts  
│   ├── FoamParticle.ts  
│   ├── Collidable.ts  
│   ├── Interactable.ts  
│   ├── CollisionManager.ts  
│   ├── Kinematic2D.ts  
│   └── ParticleManager.ts  
│  
├── graphics/  
│   ├── Particle.ts  
│   ├── CookingParticle.ts  
│   ├── AssetLoader.ts  
│   ├── Render2DData.ts  
│   ├── Renderable.ts  
│   └── Sprite.ts  
│  
└── utils/  
    ├── CONFIG.ts  
    └── randomInt.ts

**NOTES:**

- items/ is separate from entities/ because Items and Entities are separate hierarchies  
- [CampfireEmissionComponent.ts](http://CampfireEmissionComponent.ts) is shown separately because the Campfire owns a component with its own update timer  
- RealParticle classes are placed with simulation entities because they participate in real-space behaviour  
  - Visual-only Particle classes are placed in graphics/  
- Some files may be combined if they remain small and cohesive  
- SpatialGrid and ObjectPool are in core/ as shared infrastructure (can change)

**Hierarchies:**

Item (abstract)  
├── SpawnItem (abstract)  
│   ├── FoodSpawnItem  
│   └── BlockSpawnItem  
└── ToolItem (abstract)  
    ├── FireExtinguisher  
    └── FlintAndSteel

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

**Capabilities and Contracts:**  
Updateable  
Collidable  
Interactable  
Renderable  
Kinematic2D

## ---

# Project Description

Our project is a 2D particle simulation displayed on an HTML5 **Canvas**. The user selects objects from an **Inventory** and places them into the simulation. The project separates inventory objects from the actual objects that exist in the simulation so that each class has a clear responsibility.

The Inventory stores **Items.** Items are divided into two main categories: **SpawnItems** and **ToolItems**. A SpawnItem represents an object that the user can place onto the Canvas, similar to a spawn egg in a game. It is not the actual object that appears in the simulation. Instead, using a SpawnItem creates the corresponding **Entity.** **FoodSpawnItems** create **Food** Entities, while **BlockSpawnItems** create **Block** Entities. ToolItems are different: they are used to **interact** with the simulation but do not become persistent objects in the **real-space** world. For example, **Fire Extinguisher** is a ToolItem rather than a placed Entity.

Entities are the actual objects that occupy the simulation space. Entity is an abstract base class, with Food and Block as abstract categories beneath it. Food represents objects that can respond to compatible **particles.** Food does not **block or redirect** particle movement in the planned design. Some Food types can be **cooked,** but not every Food must respond to every particle. Block represents objects that occupy **space** and can affect particle movement. The exact behaviour depends on the specific Block type.

**Steak** is a concrete Food Entity. When Steak **collides** with compatible **Smoke** particles, it accumulates **cooking exposure** and transitions from **raw** to **cooked.** The planned version does not include a burnt state. While Steak is **cooking**, it continuously **emits visual cooking** particles. The **appearance** of these visual particles can change to reflect Steak’s current cooking state. These cooking particles are separate from Smoke; they show the cooking process but do not cause Steak to cook.

**Campfire** is a concrete Block Entity. When **active**, it emits Smoke particles upward at regular intervals. Campfire owns a separate **particle-emission component** that tracks simulation **ticks** and determines when the next Smoke particle should be emitted. This component **implements** the **Updateable** contract, allowing the **GameLoop** to update its **timer**. The Campfire itself does not need to be updated every frame just to track the emission interval. Whenever Smoke is emitted, the component uses the Campfire’s current position, ensuring that new particles **originate** from the Campfire even if it has been moved.

**Smoke** particles are **RealParticles** because they participate in simulation behaviour. They travel upward and can interact with compatible Food, such as Steak, contributing to its cooking exposure. Smoke may pass through certain objects and does not necessarily interact with every Food type. When Smoke reaches an **obstructing** Block, it can become **stationary** beneath that obstruction and accumulate into a denser-looking cloud. In this stationary state, the particles cannot be **redirected.** Each accumulated particle eventually dissipates after a predetermined period.

The **Fire Extinguisher** is a ToolItem that can be used to **turn off** a Campfire. It does not implement **Collidable** because the tool itself is not a placed object in the simulation world. Instead, it emits **Foam** particles. The Foam particles are the simulation objects that participate in the collision and interaction behaviour and can interact with a Campfire to turn it off. **Flint and Steel** is another planned ToolItem and is used to **turn on** a Campfire.

The project distinguishes **RealParticles** from **visual-only** **Particles.** RealParticles, such as Smoke or Foam, participate in simulation behaviour and may collide with or interact with Entities. Visual-only Particles, such as the cooking effects emitted by Steak, are drawn on the Canvas but do not participate in collision or interaction checks. This prevents purely decorative effects from requiring unnecessary simulation logic.;

The **GameLoop** coordinates **updating** and **rendering** through “window.requestAnimationFrame()”. It updates objects and components that need their state advanced, such as moving particles and the Campfire’s particle-emission component. The **SpatialGrid** organizes relevant real-space objects so collision and interaction checks can focus on nearby objects. The **EntityManager** manages the **lifecycle** of **active** Entities, while **ObjectPool** provides a separate mechanism for reusing **inactive objects.** Rendering responsibilities are kept separate from gameplay behaviour: the Canvas and rendering classes display the simulation, while the real-space entities and particle systems determine what happens in it.

## ---

# Open Design Question

- Will one **ParticleManager** manage both **RealParticles** and **visual-only** **Particles**, or will the two categories need **separate** Managers?  
- Do **InputManager** and **ControlMapper** have enough separate responsibilities to remain **two** classes?  
- Does **Inventory** or **GameLoop** need to enforce a **single** instance, or is a **normal** instance sufficient?  
- Should **Kinematic2D** be an interface, abstract class, or separate component?  
- What responsibilities for collision will SpatialGrid and CollisionManager have?

