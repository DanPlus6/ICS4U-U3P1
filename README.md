# Unit 3 Project: Particle Simulation

# Project Overview

Our project is a 2D sandbox web-game with focus on particle simulation. In this game, the user has an inventory and can spawn various items from it into the simulation sandbox. Once spawned in the simulation, the items can be dragged by the user and interact with each other. For example, the user can spawn a campfire and a steak, then cook the steak by dragging it over the campfire’s flame.

# Project Design

## Architecture:

- Separate rendering and space/logic layer

  - Real-space layer update rate is fixed 20 TPS time scale
  - Render layer update is variable by user FPS
- Separate handlers, managers from definitions, statics
- **Inventory** **and Items**: User can select and spawn various items
- **Entities**: represent actual objects that have been placed into the simulation world.
- **Particles:** represent moving simulation effects or visual-only effects that are emitted by entities or other simulation events.
- **Core Systems:** manage updating, object lifecycles, spatial organization, collision/interaction coordination, and rendering.
- **Input and control:** convert user actions into simulation actions.
- **Items** and **Entities** are two **separate inheritance hierarchies**. An Item is an inventory entry that the user selects, while an Entity is the actual object created in the simulation when a SpawnItem is used. For example, selecting a Campfire SpawnItem creates a Campfire Entity on the Canvas. The inventory item and the placed campfire are not the same object.
- **Use abstract classes for shared state and implementation.** A general category such as Item, Entity, Food, or Block should be abstract when it is not intended to be instantiated directly. Concrete subclasses represent usable objects.
- **Interfaces** should be used **selectively**, only when they define a useful capability or contract shared by different classes. We should avoid creating interfaces for every individual method or class. A class may combine capabilities when it needs them.
- **Keep responsibilities separate.** In particular, **EntityManager** manages entity lifecycle, while **ElementPool** handles reuse; visual-only particles are separate from simulation particles; and a Campfire’s emission timer belongs to its emission component rather than requiring the Campfire itself to update every frame.
- Gameplay and rendering should be separate. Rendering displays the current state; it should not be responsible for deciding gameplay interactions.

## ---

# Milestones and Progress Plan:

*Estimated project due date: **Jan 2nd**

- Dec 31 Night | render-layer refactor
- Dec 31 Night | test code for incomplete game
- Jan 1 noon | sim layer done
- Jan 1 night | game done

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
  - **ElementPool.ts**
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

#### Campfire and Smoke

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

#### Steak and Cooking Particles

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

**Enchanting Table and Fire Extinguisher**A possible extension is to allow an Enchanting Table to interact with the Fire Extinguisher.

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

NOTE*: **bold** is a class, **\#bold-w-hashtag*** *is abstract, **\*bold-w-asterisk** is an interface, **“quotation”** is just a term we use*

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

**\#Item**

- Base class for anything held by the Inventory
- Items describe selectable inventory entries; they are not automatically simulation simulation objects

**\#SpawnItem**

- A type of Item representing a placeable object, similar to a spawn egg
- It is not the actual simulation object
- Using a SpawnItem creates a corresponding Entity

**FoodSpawnItem**

- A concrete or further-specialized SpawnItem representing a Food object that can be placed into the simulation.
- Creates the corresponding Food Entity (e.g. Steak)

**BlockSpawnItem**

- A concrete or further-specialized SpawnItem representing a Block object that can be placed into the simulation
- Creates the corresponding Block Entity (e.g. Campfire)

**\#ToolItem**

- A type of Item used to interact with the simulation
- A ToolItem is not placed as a persistent simulation Entity and is not itself part of simulation collision handling
- Example: user selects/drags a Fire Extinguisher and uses it; the tool interaction ends when the user releases it
- A toolitem may have an interaction capability without having a collision capability

**FireExtinguisher**

- A concrete ToolItem
- Used to turn off a Campfire by emitting Foam particles
- The Fire Extinguisher itself is not a collidable Entity; its emitted Foam particles participate in simulation behaviour

**FlintAndSteel**

- A concrete ToolItem
- Used to turn on a Campfire

## Entity and simulation terms

**\#Entity**

- Base class for objects that exist in the simulation world.
- Entities are created by using suitable SpawnItems.
- An Entity may have position or other simulation state, and may support relevant capabilities.
- Do not assume every Entity must implement every capability or be updated every frame; those requirements depend on the specific subclass and its behaviour.

**\#Food**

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

**\#Block**

- Abstract Entity category for objects that occupy space and can affect particle movement.
- Specific block subclasses determine theri exact blocking or redirection behaviour.

**Campfire**

- Concrete Block Entity
- Can be active or inactive
- When active, emits Smoke at regular intervals
- Owns a separate particle-emission component that tracks its emission timer and implements the update contract.
- Can obstruct or redirect particles according to its collision/interaction behaviour.
- Is placed on the grid and cannot overlap other placed objects under the planned placement rules.

**\#RealParticle**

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
- Can interact with a campfire to turn it off

## Visual-only particle terms

**Particle**

- Base class for decorative or visual effects that are rendered but do not participate in simulation collision or interaction checks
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

**Updateable (interface)**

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

- Organizes relevant simulation objects by their positions
- Helps identify nearby objects for collision and interaction checks
- It is an organization/query structure; it does not necessarily need to own the actual collision response logic

**\*Collidable**

- Represents the capability or data needed to participate in collision detection
- Only objects that should physically obstruct or collide with other simulation objects need this capability
- A ToolItem such as FireExtinguisher does not need it.

**\*Interactable**

- Represents the capability to participate in a defined interaction.
- Interaction is not necessarily the same as physical collision. For example, a ToolItem may be used on a Campfire without itself becoming a collidable simulation object

**CollisionManager**

- Coordinates collision detection and/or collision response between relevant simulation objects.
- Its exact responsibilities should be defined separately from the SpatialGrid’s role in organizing nearby objects.

**EntityManager**

- Manages the lifecycle of active Entities, including creation/spawning, removal or deactivation, and returning inactive Entities for reuse.
- It should coordinate with an ElementPool rather than duplicate the pool’s object-reuse responsibility

**ElementPool (abstract)**

- Abstract base for reusable pools of objects
- Manages available/inactive instances and provides a way to reuse them instead of repeatedly creating new objects
- Different object categories may require specialized pools.
- The pool handles reuse; managers such as EntityManager or ParticleManager decide when objects should be acquired, activated, deactivated, or returned.

**\*Kinematic2D**

- Proposed contract or component for 2D motion-related data such as position (x,y), velocity, and diretion/angle(theta)
- Whether this should be an interface, abstract or component remains an open design decision
- It should only be applied to objects that actually need those motion properties

**ParticleManager**

- Manages particle creation, activation, deactivation, and/or pooling
- The team still needs to decide whether one manager should handle both RealParticles and visual-only Particles or whether separate managers are clearer

**Canvas**

- Holds or references the HTML5 Canvas used to display the simulation

**\*Renderable**

- Represents the ability to provide renderable information or be drawn
- Rendering capability is independent of whether an object is interactable or collidable

**\*Render2DData**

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
- The **ElementPool** provides reusable inactive instances for the manager to use

**Visual and rendering layer**

- **Particle** is the abstract base for visual-only particles
  - **CookingParticle**
- **Renderable, Render2DData, Sprite, AssetLoader,** and **Canvas** support drawing
- Visual-only particles are rendered but are not added to simulation collision or interaction checks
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
- **ElementPool:** Reuse inactive object instances
- **SpatialGrid:** Organize/query nearby simulation objects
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
│   └── InputListener.ts
│
├── core/
│   ├── RenderManager.ts
│   ├── GameLoop.ts
│   ├── ElementPool.ts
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
- RealParticle classes are placed with simulation entities because they participate in simulation behaviour
  - Visual-only Particle classes are placed in graphics/
- Some files may be combined if they remain small and cohesive
- SpatialGrid and ElementPool are in core/ as shared infrastructure (can change)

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

The Inventory stores **Items.** Items are divided into two main categories: **SpawnItems** and **ToolItems**. A SpawnItem represents an object that the user can place onto the Canvas, similar to a spawn egg in a game. It is not the actual object that appears in the simulation. Instead, using a SpawnItem creates the corresponding **Entity.** **FoodSpawnItems** create **Food** Entities, while **BlockSpawnItems** create **Block** Entities. ToolItems are different: they are used to **interact** with the simulation but do not become persistent objects in the **simulation** world. For example, **Fire Extinguisher** is a ToolItem rather than a placed Entity.

Entities are the actual objects that occupy the simulation space. Entity is an abstract base class, with Food and Block as abstract categories beneath it. Food represents objects that can respond to compatible **particles.** Food does not **block or redirect** particle movement in the planned design. Some Food types can be **cooked,** but not every Food must respond to every particle. Block represents objects that occupy **space** and can affect particle movement. The exact behaviour depends on the specific Block type.

**Steak** is a concrete Food Entity. When Steak **collides** with compatible **Smoke** particles, it accumulates **cooking exposure** and transitions from **raw** to **cooked.** The planned version does not include a burnt state. While Steak is **cooking**, it continuously **emits visual cooking** particles. The **appearance** of these visual particles can change to reflect Steak’s current cooking state. These cooking particles are separate from Smoke; they show the cooking process but do not cause Steak to cook.

**Campfire** is a concrete Block Entity. When **active**, it emits Smoke particles upward at regular intervals. Campfire owns a separate **particle-emission component** that tracks simulation **ticks** and determines when the next Smoke particle should be emitted. This component **implements** the **Updateable** contract, allowing the **GameLoop** to update its **timer**. The Campfire itself does not need to be updated every frame just to track the emission interval. Whenever Smoke is emitted, the component uses the Campfire’s current position, ensuring that new particles **originate** from the Campfire even if it has been moved.

**Smoke** particles are **RealParticles** because they participate in simulation behaviour. They travel upward and can interact with compatible Food, such as Steak, contributing to its cooking exposure. Smoke may pass through certain objects and does not necessarily interact with every Food type. When Smoke reaches an **obstructing** Block, it can become **stationary** beneath that obstruction and accumulate into a denser-looking cloud. In this stationary state, the particles cannot be **redirected.** Each accumulated particle eventually dissipates after a predetermined period.

The **Fire Extinguisher** is a ToolItem that can be used to **turn off** a Campfire. It does not implement **Collidable** because the tool itself is not a placed object in the simulation world. Instead, it emits **Foam** particles. The Foam particles are the simulation objects that participate in the collision and interaction behaviour and can interact with a Campfire to turn it off. **Flint and Steel** is another planned ToolItem and is used to **turn on** a Campfire.

The project distinguishes **RealParticles** from **visual-only** **Particles.** RealParticles, such as Smoke or Foam, participate in simulation behaviour and may collide with or interact with Entities. Visual-only Particles, such as the cooking effects emitted by Steak, are drawn on the Canvas but do not participate in collision or interaction checks. This prevents purely decorative effects from requiring unnecessary simulation logic.;

The **GameLoop** coordinates **updating** and **rendering** through “window.requestAnimationFrame()”. It updates objects and components that need their state advanced, such as moving particles and the Campfire’s particle-emission component. The **SpatialGrid** organizes relevant simulation objects so collision and interaction checks can focus on nearby objects. The **EntityManager** manages the **lifecycle** of **active** Entities, while **ElementPool** provides a separate mechanism for reusing **inactive objects.** Rendering responsibilities are kept separate from gameplay behaviour: the Canvas and rendering classes display the simulation, while the simulation entities and particle systems determine what happens in it.

## ---

# Open Design Question

- Will one **ParticleManager** manage both **RealParticles** and **visual-only** **Particles**, or will the two categories need **separate** Managers?
- Do **InputManager** and **ControlMapper** have enough separate responsibilities to remain **two** classes?
- Does **Inventory** or **GameLoop** need to enforce a **single** instance, or is a **normal** instance sufficient?
- Should **Kinematic2D** be an interface, abstract class, or separate component?
- What responsibilities for collision will SpatialGrid and CollisionManager have?

# **Unit 3 Project: Particle Simulation**

# Project Plan, Program Requirements, and Specifications

# **1\.	Project Overview**

Our project is a 2D sandbox web game focused on particle simulation, displayed using an HTML5 Canvas. Users interact with the simulation through an Inventory containing selectable Items. Items are divided into SpawnItems and ToolItems. SpawnItems create corresponding Entities when used, while ToolItems allow users to interact with the simulation without becoming persistent objects in the simulation world.

Entities represent objects placed within the simulation. They are organized into different categories, including Food and Block. Food Entities can respond to compatible particles, while Block Entities can obstruct or redirect particle movement according to their collision behaviour. Users can place, move, and interact with these objects according to their respective placement and movement rules.

The simulation distinguishes between RealParticles and visual-only Particles. RealParticles participate in simulation behaviour and may move, collide, or interact with Entities. Examples include SmokeParticles, SparkParticles, FoamParticles, and EnchantParticles. Visual-only Particles are rendered effects that do not participate in ordinary collision or interaction checks. Examples include CookingParticles, BlastParticles, and FalloutParticles.

The different objects and particles work together to create the simulation’s gameplay features. For example, a user can place a Campfire and a Steak, ignite the Campfire using FlintAndSteel, and allow the emitted SmokeParticles to interact with and cook the Steak. The Steak also emits visual-only CookingParticles while it is actively exposed to Smoke. Similarly, the Fire Extinguisher emits FoamParticles to extinguish a Campfire, while the EnchantTable provides an enchantment effect for compatible tools.

Supporting systems coordinate the simulation’s behaviour. GameLoop manages fixed-rate simulation updates, SpatialGrid organizes Entities for nearby-object queries, CollisionManager coordinates collision detection and interactions, and the relevant managers handle Entity and particle lifecycles. RenderManager and the Canvas display the current simulation state independently of the simulation update rate.

# **2\.	Project Design**

## 2.1	Design Principles

The project follows these design principles:

- **Modularity:** Classes and systems have clearly defined responsibilities so that different features can be developed and maintained independently  
- **Single Responsibility Principle:** Classes should focus on one primary responsibility. Large classes that manage unrelated behaviours should be avoided.  
- **Abstraction:** Abstract classes are used to define shared properties and behaviour for related subclasses.  
- **Code reusability:** Shared functionality should be implemented in appropriate base classes or reusable components rather than duplicated.  
- **Separation of Concerns:** Simulation logic, rendering, user input, and object management are kept separate.  
- **Maintainability:** The design should remain understandable and allow individual features to be modified without requiring unnecessary changes throughout the project.

## 2.2	Additional Team Rules

- Inheritance hierarchies should generally have no more than 3 levels  
- Abstract classes and abstract methods are referred to when they appropriately represent shared behaviour  
- Interfaces should be used for shared capabilities or contracts when appropriate, rather than creating unnecessary abstractions  
- Only the Collidable and Renderable capabilities are planned as interfaces in the current design  
- Classes should avoid excessive nesting and unnecessary complexity  
- Code should be organized into cohesive modules and files  
- Commits should be made regularly and should represent focused changes rather than large collections of unrelated changes

## 2.3	Architecture:

### Arch Overview

- **Simulation Layer:** Operates at a fixed target rate of 20 ticks per second (TPS). It manages object updates, particle movement, collision, interactions, and other gameplay behaviour.  
- **Rendering Layer:** Operates independently of the simulation tick rate and renders at the available frame rate. It displays the current state of the simulation. (honestly if ur client is laggy that lwk ur fault cuz the server TPS does not wait 😤 how bt u get a better gpu like other players)  
* **Inventory** **and Items**: Store selectable objects and tools that users can use within the simulation.  
* **Entities**: represent actual objects that have been placed into the simulation world.  
* **Particles:** Represent moving simulation effects or visual-only effects that are emitted by entities or other simulation events.  
* **Core Systems:** manage updating, object lifecycles, spatial organization, collision detection, particle management, and rendering.  
* **Input and Control:** convert user actions into simulation actions.

### Arch Layers

* **Simulation/Real-Space Layer**  
  * Entity  
    * RenderableEntity → *\*Renderable*  
      * CookingParticle \-- spawned “by” Campfire, cooks Steak (Food) on contact, pass thru  
      * FoamParticle \-- spawned “by” Extinguisher, dmg Campfire  
      * EnchantParticle \-- spawned “by” Etable  
      * SparkParticle \-- spawned “by” FlintAndSteel, heals Campfire  
      * Block  
        * Campfire  
        * Etable  
      * Food  
        * Steak  
* **Rendering Layer:**  
  * \**Renderable*  
  * RenderableElement  
    * Sprite  
      * Item  
        * SpawnItem  
          * BlockItem  
            * SpawnCampfire  
            * SpawnEtable  
          * FoodItem  
            * SpawnSteak  
        * ToolItem  
          * Extinguisher  
          * FlintAndSteel  
          * Nuke

* **Managers**  
  - **InputManager** \-- listen raw input  
  - **GameLoop** \-- update state of objects per TPS

  - **SpatialGrid** \-- hold all entities  
  - **EntityManager** \-- entity spawn middleman; item/block spawners communicate with EntityManager (passing location and entity type), which communicates with SpatialGrid to spawn in an actual entity

  - **RenderManager** \-- update render per FPS (queue, calls render() method of all Renderable)  
  - **AssetLoader** \-- ran **on start** to load all assets  
  - **ParticleManager** \-- aggregated by particle spawning entities, when constructing, pass possible particle parameters (i.e velocity, location, RGBA bounds or RGBA preset with weights for random choice)

  - **CONFIG.ts** \-- global consts and defaults; this file exists to ensure configuration can be accessible from one point rather than having to go inside individual classes’ files (NOTE we should probably split into 3 configs for the two layers and manager configs)  
  - **index.ts** \-- only script imported by index.html, handles EVERYTHING (note: make sure there’s a entrypoint function to actually start the game and hold the game until assets loaded)

## ---

# Milestones and Progress Plan:

*Estimated project due date: **Dec. 16th***

- Finish the lowest-level interfaces and foundational abstractions by Dec. 7th
- Finish the simulation layer by Dec. 10th

Can be adjusted\!

## ---

# Team Responsibilities and Planned Features

### Ryan:

#### Campfire and Smoke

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

#### Steak and Cooking Particles

- Steak is a placeable Food Entity  
- Steak can be repositioned freely and does not need to snap to the simulation grid  
- Steak has nine cooking stages represented by nine different sprites.  
- Its cooking progression is tracked using a cooking-progress value called cookHp.  
- Cooking progress increases when Steak interacts with compatible SmokeParticles.  
- The planned cooking progression uses a maximum cookHp value of 180, with the visual stage advancing every 20 units. This produces nine stages, indexed from 0 to 8\.  
- Steak cannot progress beyond its final cooking stage.  
- The planned design does not include a burnt stage.  
- Steak tracks whether it is currently exposed to Smoke.  
- While Steak is actively exposed to Smoke, it periodically emits CookingParticles.  
- CookingParticle is a visual-only particle whose appearance reflects Steak’s cooking stage at the time it is emitted.  
- CookingParticles are emitted only while Smoke is actively interacting with Steak.  
- CookingParticle emission stops when Smoke is no longer interacting with Steak.  
- CookingParticles do not collide with simulation objects and do not contribute to Steak’s cooking progression.  
- SmokeParticles, rather than Flame or CookingParticles, are responsible for advancing Steak’s cooking progression.

## 3.3 Ian: Flint and Steel, Enchanting Table, Spark, and Enhancement

1. ### FlintAndSteel and SparkParticle

- FlintAndSteel is a ToolItem used to ignite Campfires  
- FlintAndSteel emits SparkParticles when used  
- SparkParticle is a RealParticle that participates in simulation interactions  
- When a SparkParticle interacts with a Campfire, it causes the Campfire to ignite.  
- FlintAndSteel itself does not become a persistent Entity in the simulation.  
- The SparkParticles, rather than the ToolItem itself, participate in the relevant simulation interactions.

2. ### EnchantTable and EnchantParticle

- EnchantTable is a placeable Block Entity.  
- EnchantTable emits EnchantParticles.  
- EnchantParticle is a RealParticle associated with the EnchantTable’s enchantment effect.  
- A compatible ToolItem can become enchanted through either direct interaction with the EnchantTable or interaction with one of its EnchantParticles.  
- The enchantment effect can only be applied once to a given tool.  
- The Fire Extinguisher is the tool currently intended to support enchantment.  
- Once enchanted, the Fire Extinguisher emits FoamParticles at twice its normal emission rate.  
- EnchantParticles are distinct from Sparkparticles and from the FoamParticles emitted by the Fire Extinguisher.  
- EnchantParticles are responsible for triggering or communicating the enchantment interaction; they do not replace the particle effects emitted by the enchanted tool.

## 3.4 David: Fire Extinguisher, Foam, Nuke, Blast, and Fallout

1. ### FireExtinguisher and FoamParticle

- FireExtinguisher is a ToolItem, not a placed Entity  
- The Fire Extinguisher is used to extinguish a lit Campfire  
- When used, the Fire Extinguisher emits FoamParticles into the simulation  
- FoamParticle is a RealParticle that participates in simulation collision and interaction behaviour  
- When a FoamParticle interacts with a Campfire, it causes the Campfire to become unlit.  
- Extinguishing a Campfire stops its future Smoke emission and turns off its Flame.  
- The Campfire remains present in the simulation after being extinguished and displays its inactive appearance.  
- The Fire Extinguisher itself does not physically obstruct simulation particles; its interaction with the Campfire is carried out through its emitted FoamParticles  
- If the Fire Extinguisher has been enchanted, it emits FoamParticles at twice its normal emission rate

2. ### Nuke, BlastParticle, and FalloutParticle

- Nuke is a Toolitem used to affect the simulation  
- Nuke does not become a persistent Entity in the simulation world  
- When activated, the Nuke immediately triggers an explosion effect.  
- The explosion produces two distinct visual particle styles: BlastParticle and FalloutParticle  
- BlastParticle represents the visual effect of the explosion  
- FalloutParticle represents the visual effect associated with the explosion’s aftermath  
- Both BlastParticle and FalloutParticle are visual-only particles. They do not participate in ordinary simulation collision or interaction checks.  
- Activating the Nuke clears the active simulation by removing or deactivating the current active placed Entities and simulation-interacting particles.  
- The Nuke’s own visual explosion effects may continue rendering until their visual lifetimes or animations are complete.  
- The Nuke’s internal implementation, including its animation sequence, particle emission pattern, visual timing, particle lifetimes, and the order in which the simulation is cleared, may be refined during development.  
- The final implementation must preserve the intended outcome: activating the Nuke produces an explosion effect using BlastParticle and FalloutParticle and clears the active simulation.

## ---

# **4\. 	Particle Style Requirement**

The planned features provide the following particle styles:

**Ryan:**

- **SmokeParticle**: a simulation particle emitted by a lit Campfire that can interact with Food and contribute to cooking  
- **CookingParticle:** a visual-only particle emitted by Steak while it is actively exposed to Smoke

**Ian:**

- **SparkParticle:** a simulation particle emitted by FlintAndSteel that interacts with campfires to ignite them  
- **EnchantParticle:** a simulation particle associated with the EnchantTable’s tool-enchantment effect

**David:**

- **FoamParticle:** a simulation particle emitted by the Extinguisher that interacts with Campfires to extinguish them.  
- **BlastParticle:** a visual-only particle associated with the Nuke’s explosion.  
- **FalloutParticle:** a visual-only particle associated with the Nuke’s aftermath.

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
- “spawn eggs” for objects, not the actual simulation objects

**ToolItem**

- Is-a **Item**
- can interact, is not collideable, does not get “spawned” into simulation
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
**ElementPool** (class) (holds all simulation-layer objects, cares about existence so unused entities can be reset to create new entities)
**Food** (class)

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

**ElementPool**.ts

- abstract class for creating pools for game-objects (e.g players, entities, particles)

**SpatialGrid**.ts

- spatial grid for containing bottom "simulation layer" game objects for collision checking

**Updateable**.ts

- contract for updateable game objects (e.g particles, player, walls) for managers

**Collideable**.ts

- contract for collideable game objects

**CollisionManager**.ts

- class (could be singleton) for managing collision between objects

**Entity**.ts

- class for defining "entities," base simulation objects

**EntityManager**.ts

- class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)

**Kinematic2D**.ts

- contract for 2d kinematic quantities for simulation game objects (should be entities) (x,y, velocity, theta)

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

## Design by Layer:

- **Outside-of-space**
  - **Inventory (items and how many you have)**
    - **Item (held by inventory) (class)**
      - **SpawnItem** (class) (“spawn eggs” for objects, not the actual simulation objects)
      - **ToolItem** (class) (can interact, is not collideable, does not get “spawned” into simulation) (e.g fire extinguisher, drag on screen, disappear on mouse lift)
        - **FireExtinguisher** (class) (child of ToolItem, has particle spawner interface)
  - **Input manager** (receives input (map of key as string to boolean meaning if pressed)
  - **Game loop (singleton?)**
    - **Ticks all Updateable (update everything every fps)**
    - **Updateable (class) (is this needed) (all game elements that are updated every tick/frame)**
- **Real space layer**
  - **Spatial grid** (class) (holds all interactable/collideable game objects, cares about collision and interaction)
  - **ElementPool** (class) (holds all simulation-layer objects, cares about existence so unused entities can be reset to create new entities)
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

src/├── **index**.ts

- main script that is included by only html page

├── control│   ├── **ControlMapper**.ts

- maps input to control actions (Record\<string,bool\>)

│   └── **InputManager**.ts

- manages/receives player control input (redundant?)

├── core     // core engines (for entire game and not specific stuff)│   ├── **Canvas**.ts

- game canvas (holds HTML5 Canvas)

│   ├── **GameLoop**.ts

- class (may not have to be) for managing updating the game (loop)

│   ├── **ElementPool**.ts

- abstract class for creating pools for game-objects (e.g players, entities, particles)

│   ├── **SpatialGrid**.ts

- spatial grid for containing bottom "simulation layer" game objects for collision checking

│   └── **Updateable**.ts  		// contract for updateable game objects (e.g particles, player, walls) for managers

├── entities    			// bottom/simulation layer stuff│   ├── **Collideable**.ts

- contract for collideable game objects

│   ├── **CollisionManager**.ts

- class (could be singleton) for managing collision between objects

│   ├── **Entity**.ts

- class for defining "entities," base simulation objects

│   ├── **EntityManager**.ts

- class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)

│   ├── **Kinematic2D**.ts

- contract for 2d kinematic quantities for simulation game objects (should be entities) (x,y, velocity, theta)

│   └── **ParticleManager**.ts

- class (could singleton?) for managing particles spawning and pooling

├── graphics    		// rendering related stuff, (NOT restricted to top view layer)│   ├── **Particle**.ts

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

# UML Diagram

- **Association**:
  - Solid line
  - A has-a/uses B (bidirectional)
  - Two independent classes/modules interact with each other without affecting each other’s lifecycle
- **Navigable Association**:
  - Solid line with skeleton arrow
  - Association but it’s directed/one-sided
  - Ex: **CollisionManager** holds a reference to **SpatialGrid** as an attribute
- **Inheritance**:
  - Solid line with hollow arrow
  - A is-a B
  - Class extending class
  - Ex: **Steak** extends **Food** class
- **Implementation:**
  - Dotted line with hollow arrow
  - A can-do B
  - Class implementing interface
  - Ex: **Food** implements the **Renderable** interface
- **Dependency**:
  - Dotted line with skeleton arrow
  - A uses B
  - A module needs to use another module
  - Ex: **SpatialGrid** has a method **insertObj(e: GameElement)**, so **GameElement** needs to be imported
- **Aggregation**:
  - Solid line with hollow diamond
  - A has-a B
  - A ‘container’ class holds other objects but they can be shared and exist independently; deleting ‘container’ does not destroy held objects
- **Composition**:
  - Solid line with solid diamond
  - B is part-of A
  - Aggregation but a ‘container’ manages the lifecycle of contained objects; contained objects cannot exist independently from ‘container’
  - Ex: **FoodPool** instantiates live **Food** objects; **Food** objects must be spawned or reset by the pool and must not exist independently for optimization purposes
    - Note: **FoodPool** is not a class; instantiated from **ElementPool\<T\>**
    - `const FoodPool = new ObjectPool<Food>();`

[image1]: data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAD/CAYAAACXWZ93AAA6OElEQVR4Xu2dC7zVY/b/x21cBymiFGNUrpXQFaVQigpNpSLkkhqT6DoqpZKEJGUoNXRzSZcRpZDcihJGuZWDSeMylCl3M/P8vdf8nu//Od/O6Xs67XPO/p4+79frYe/9ve592p+9nrXWs9avnHO3/TLGaWhoaGjkOcb+6pf/fPDL+OKX8U8NDQ0NjVwDbfwMofz6l/FfJ4QQIg7a+G8JpRBC5I+EUgghEpBQCiFEAhJKIYRIQEIphBAJSCiFECIBCaUQQiQgoRRCiAQklEIIkYCEUgghEpBQCiFEAhJKIYRIQEIpRFHwn//8x02YMMEtXLgwvqlE2Lx5sytTpox7/fXX45sKRKVKldyTTz4Zf3lHQUIpRFGAqPzmN79xZcuWdd9//318c7Hz73//2y1atMj961//im/Kk8mTJ9vwPPvss+6LL6g2tkMioRSiKGjZsqXr37+/O+KII9yUKVPim92PP/7oVq1a5V599VX39dd8/f4/WKPvvPOOe+WVV9znn3+eaxsgdmz729/+ZueJs3HjRvfSSy+5999/P3qNc37wwQfuhx9+iF777rvv7DzsyzGezz77zJ1zzjmud+/e7u9//7u99uGHH7pvv/022ufnn3927733nh375ZdfRq/DunXrzILl/C+88IJ788033X//m2p5kVAKkWkQl1133dWtXr3aDR482J166qm5tq9YscJVrFjR1a1b1zVq1Mjtv//+bvTo0bYNkTnqqKNcjRo1XJMmTcwiveaaa6Jj77rrLrfvvvu6M88809WrV88deOCB7vnnn4+233777ba9QYMG7qCDDnJt2rRxP/30k9u0aZP71a9+5ZYvX277PfPMM3bu+vXru9NPP92OmTlzpm3r16+f22uvveweW7duba9hHc+dO9cev/vuu+53v/udO+6441zz5s1tSn/99df/7wZ+gXvv27ev/f+0006zc5933nnR9hQioRQi0wwcONAECD7++GO3yy67mGh6OnXq5K644oro+cqVK91FF11kVt/QoUNdw4YNo22ffvqpO//8892GDRvcmjVr7Fzz5s2Ltvfs2dNEC4tt7dq1brfddnMvv/yybeMYxBJfaVwoO3fu7G688cboPLfccoudx1OrVi03YsSI6HkolAgr9+StRCzbnXfe2abnULt2bVelShW7PixevNiujUWbUiSUQmQSpqQVKlTI5d9r1qyZ69GjR/Qci+3II490CxYs2MJ/OWnSJLP0Hn744S38iZyzXLlyuaaxWKeI0Pr1693YsWPtvCFMgSEulB6EmKkxlipi58lPKPF1IsZz5syJtkHNmjXdTTfdZI/r1Klj03aPvzbT8JRS8kLJL2KLFi00NLJijBw5Mv5PdJt47LHHTBSwKrHSGK1atbLpKT47QBwREqa2e++9t2vfvr1ZZYAIcg9Vq1Z1v/71r+2esMhg2LBh7thjj/WXMpiqcz18nQgwIpUXcaHEb3rwwQe7Y445xqb4J598sm335CeUCCv7LV26NNoGTZs2dV27drXH3EN4LH5Ujnnuueei11JGyQslPhr+CBoa2TAuvfTS+D/RbQLfIf5BfHThwEp84IEHcu3LVBvhateunQlp3IIkoIMligXH4/Hjx1uaTghTekQoJyfH3XrrrSZ8eREKJdFrzjlx4sRoOyJYEKFE5LE842lP+FsHDBhgjyWUQoh8wYe40047WSQ5DjMn77ccM2aMRZE9RL0REsRw+vTpW0yPy5cvb1NdptmcP4xmI54HHHCATfnxEeLD9JFqrNOzzjrLjRs3LpdQ4hPl8UcffRSdB6uW1wj8AELpp9LghRKYZmO9eoiY77nnnu6RRx6x5xJKIUS+9OrVy1WvXj3+skEqEGLBFLt79+6uWrVqJiaIJlYoU1/8fzxnSjxo0CDzOV544YWucuXK7quvvrLzIGgce8cdd9j0HgG77777ouvgD2X7kCFDLOCCyDI9D4USFwDT/nPPPddEFNfAzTffbCLM9B6/JlFqpv9E7SEUyvnz57s99tjD3Ad33nmnO+mkkyyy70VWQimEyBcsqmXLlsVfjpg6daoFTphyE7km6sx0FX+h918CQQ+sOfIw77333lw5jogpgoUQjho1yr322mvRNkCsHn30URNRROyf/6Qt9f9e51w+aRyrc/jw4SbI3gKeNWuWpRchlGzn/hBuIMgUWqAIPylNHM/1vEjC7Nmzc60A4v1y7X/84x/RaylDQimEEAlIKIUQIgEJpRBCJCChFEKIBCSUQgiRgIRSCCESkFAKIUQCEkohhEhAQimEEAlIKIUQIgEJpRBCJCChFEKIBCSUQgiRgIRSCCESkFAKIUQCEkohhEhAQimEEAlIKIUQIgEJpRBCJCChFEKIBCSUIn1s2LAh/pIQRYmEUqQLugjSOrVdu3bW+nVHhE6MixYtcv/617/imwoF/cB9t8a84Fo7+I+ThFKkiw8//NC1bNnSelAz6D8db9laknAvZ5xxhnvggQfim9z06dNd37594y9vM99++60rU6ZMxt733nvv7f7617/GXzb++9//Wk9uxHQHRkIp0gnW5EUXXeR22WUX+yIjTkuXLo3vVuxgff361792++67r/vkk09ybaOP9llnnZXrtWxAQpmIhFKkm9WrV5tg7rrrrvaFbtCggYlVScG1K1WqZK6B1q1b59oWF8rvvvvOTZ482fXs2dMNGjTILVu2zF7/+eef3ciRI937778f7QuvvPKK+/Of/+x++uknd8stt7h//OMf0ba5c+e6AQMGuPvvv9/98MMPtv3TTz+1bYjd448/7vr16+f69OnjZs2aZa95EEqOnzp1qt3L2LFj3ddfIwl5CyWWLOfHOp4xY4bdTylHQilKBzk5Oe6Pf/yj23333SPBzM9KKkoQygMPPNBEav/99zdR8sSFsnHjxu7kk09248aNM6Hcc889TbDgtNNOc9dee220LzRv3tx17drVffPNN/YeEU7g2LJly7oRI0a4/v37u3PPPde2v/HGG9H2ChUquNtuu83dfvvt7tBDD83lAkAoa9eu7S6//HLb55hjjrHPD+JCOXPmTPMR33jjje6+++5zJ510kmvVqlV0rlKKhFKULj766CMTzD322MO+4CeccIJ75JFHcllQRQlCWa5cOXt87733uooVK0ZBl1Ao8TNiAX7wwQfRsRdffLFr27atPZ4wYYId+5///MeeE2zZbbfdzL0QCuX3339vwvXggw9G5xk6dKhtf+utt+z5XXfd5Z555ploO/eFWHoQSqxyz6pVq+z4FStWbCGUhx9+uBszZky072effWauBm8Nl1IklKJ0whcYq2mvvfayL3r16tUtwELEuCgJhRKRwzLr1q2bPY9blD/++KObN2+eGz16tE1lGzZs6Jo0aWLbNm7caGL//PPP2/N77rnHHXXUUfY4FMo1a9bY4/feey86L2IaCiW88MILbvz48XYdBJlzexDKSZMmRc/9a0zFQ6H8/PPP7THn4MfHD0T37rvvznV8KUNCKUo3pBMxTSS4wpf82GOPLVLBDIUSsM4QpZdfftndfPPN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
