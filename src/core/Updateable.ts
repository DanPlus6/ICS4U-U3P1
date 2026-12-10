// contract for updateable game objects (e.g particles, player, walls) for managers
export interface Updateable {
        update(deltaT: number): void;
}