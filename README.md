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

# **3\.	Functions and Features**

## 3.1	Inventory, Items, and User Interaction

- The Inventory stores selectable Items that users can access during the simulation.  
- Items and Entities are separate inheritance hierarchies.  
- An Item represents an inventory entry and is not automatically a real-space object.  
- Items are divided into two main categories: SpawnItems and ToolItems

### SpawnItems

- A SpawnItem represents an object that the user can place into the simulation.  
- Using a SpawnItem creates the corresponding Entity.  
- The SpawnItem itself does not become the placed Entity.  
- FoodSpawnItems create Food Entities.  
- BlockSpawnItems create Block Entities.

### ToolItems

- A ToolItem represents a temporary tool used to interact with the simulation  
- ToolItems do not become persistent Entities in the simulation world  
- A selected tool follows the cursor while being used  
- Tool interactions are performed over the simulation Canvas while the appropriate input is held.  
- Releasing the input ends the current tool interaction.  
- Tools may interact with Entities directly or emit particles that carry out the interaction.  
- A ToolItem does not need to physically obstruct simulation objects to interact with them.

### Placement and Movement

- Block Entities are placed according to the simulation Grid.

## 3.2	Ryan: Campfire, Flame, Smoke, and Steak

1. ### Campfire and Flame

- Campfire is a placeable Block Entity  
- Campfire snaps to the simulation grid when placed and cannot overlap other placed objects  
- A Campfire has two states: lit and unlit  
- When unlit, the Campfire displays its inactive appearance  
- When lit, the Campfire displays its burning appearance and emits SmokeParticles at regular simulation-tick intervals  
- Campfire manages its own Smoke emission timer and Flame animation through its update behaviour. A separate CampfireEmissionComponent is not required.  
- Newly emitted SmokeParticles originate from the Campfire’s current world position. Moving a Campfire therefore changes the origin of future SmokeParticles.  
- The Smoke spawn position and direction must allow particles to leave the Campfire’s collision region.  
- Campfire owns a separate Flame object through composition.  
- Flame is independently renderable but remains associated with its Campfire.  
- Flame follows the Campfire’s position and cannot be dragged independently.  
- Flame is visible only while the Campfire is lit.  
- Campfire controls when Flame advances its animation, while Flame manages its own animation sprites and current frame.  
- Igniting an unlit Campfire activates Flame, resets its animation to the first frame, and begins the relevant emission and animation timing.  
- Attempting to ignite an already lit Campfire does not unnecessarily restart its timers or animation.  
- Extinguishing a Campfire turns Flame off and stops future Smoke emission.  
- Attempting to extinguish an already unlit Campfire does not unnecessarily reset its state.  
- Campfire participates in Block collision behaviour and can obstruct or redirect particles according to the applicable collision rules.


2. ### SmokeParticle

- SmokeParticle is a RealParticle emitted by a lit Campfire  
- RealParticles participate in simulation behaviour, and may interact or collide with other simulation objects  
- SmokeParticles move through the simulation using their own position and velocity.  
- SmokeParticles can pass through Food without physically obstructing it.  
- SmokeParticles can interact with compatible Food, particularly Steak, and contribute to its cooking progression.  
- When a SmokeParticle reaches a Block that obstructs its movement, it stops at its collision position.  
- Once stationary, a SmokeParticle has zero velocity and cannot be redirected.  
- Stationary SmokeParticles remain at their individual stopping positions and naturally overlap to create a denser-looking cloud.  
- A separate vertical stacking algorithm is not required.  
- Stationary SmokeParticles appear more opaque than moving SmokeParticles.  
- Stationary SmokeParticles eventually disappear after their stationary lifetime expires.  
- SmokeParticle is responsible for the cooking interaction. Flame itself does not cook Food.

3. ### Steak and CookingParticle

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

# **5\.**	**Supporting Simulation Systems**

The following systems' responsibilities are defined at a high level, while their internal implementation may be refined in the development process.

## 5.1 GameLoop

- GameLoop coordinates the fixed-rate simulation updates  
- The simulation logic operates at a target of 20 TPS  
- Each tick updates the relevant simulation systems and objects  
- GameLoop is responsible for coordinating gameplay updates, not for performing the rendering process

## 5.2 RenderManager and Rendering

- RenderManager coordinates the rendering of visible objects and particle effects  
- Rendering operates independently of the fixed simulation tick rate  
- Rendering uses the available display frame rate and is scheduled separately from simulation updates  
- RenderManager obtains the necessary visual information from renderable objects and draws them through the Canvas  
- Renderable objects are drawn according to their rendering priority so that objects appear in the appropriate visual order  
- Rendering displays the current simulation state and does not determine gameplay rules or object interactions  
- The exact rendering pipeline, drawing sequence, coordinate conversion, and render-data organization may be refined during implementation.

## 5.3 SpatialGrid

- SpatialGrid organizes simulation Entities according to their positions  
- It supports nearby-object queries used by collision detection and interaction checks  
- Organizing objects spatially helps reduce unnecessary checks between objects that are far apart.  
- SpatialGrid is responsible for spatial organization and querying, not for deciding the actual collision response.  
- Entities may be active or inactive.  
- Inactive Entities may remain stored in SpatialGrid but must not be displayed or included in applicable simulation updates and collision/interaction processing.

## 5.4 Entity and Particle Management

- EntityManager coordinates the lifecycle of Entities, including their creation, activation, deactivation, and removal when appropriate.  
- Particle management coordinates the creation, updating, and removal of particles.  
- RealParticles and visual-only Particles have different simulation responsibilities, even if their lifecycle management is organized through shared or separate managers.  
- The exact division of particle management responsibilities may be refined during implementation.  
- The current design does not use an ObjectPool.  
- Inactive Entities may remain stored in the SpatialGrid rather than being managed through a separate object-reuse pool.

## 5.5 CollisionManager

- CollisionManager coordinates collision detection and interactions between relevant simulation objects.  
- It uses the appropriate spatial information to identify potential collision candidates.  
- It determines when relevant objects overlap or interact.  
- It coordinates the resulting interaction behaviour through the objects involved.  
- Not every object needs to participate in physical collision.   
- Food does not block or redirect particle movement in the planned design.  
- Visual-only Particles do not participate in ordinary simulation collision or interaction checks.

## 5.6 Canvas and Coordinate Systems

- The simulation is displayed through an HTML5 Canvas  
- Simulation objects maintain their world-space positions independently of their rendered screen positions  
- The Canvas and rendering systems handle the conversion between world coordinates and screen coordinates where required  
- World-space coordinates represent an object’s position in the simulation, while screen-space coordinates represent its position on the displayed Canvas  
- Rendering should not directly alter an object’s underlying simulation position
