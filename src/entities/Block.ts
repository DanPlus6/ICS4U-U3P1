import type { Particles } from "../geometry/Particle.js";
import { Entity } from "./Entity.js";

export abstract class Block extends Entity {
    public abstract deflect(p : Particles): void;
}