// class (may not have to be) for managing updating the game (loop)
import { CONFIG } from '../CONFIG.ts';
import type { Updateable } from './Updateable.ts';

/** Backend game-loop manager, manages updates of all game-elements requiring updates */
export class GameLoop {
        /** references to updateable game elements */
        private elems: Updateable[];
        /** game loop interval id, kept to clear interval if needed */
        private intvId: ReturnType<typeof setTimeout>;

        private static _inst: GameLoop;
        private constructor() {
                this.elems = new Array<Updateable>();
        }

        public get inst(): GameLoop {
                if (!GameLoop._inst) GameLoop._inst = new GameLoop();
                return GameLoop._inst;
        }

        public start(): void {
                this.intvId = setInterval(
                        () => this.elems.forEach((u: Updateable) => u.update()),
                        CONFIG.TPS
                );
                console.info(`GameLoop.start: started game loop (interval id ${this.intvId})`);
        }

        public stop(): void {
                clearInterval(this.intvId);
                console.log(`GameLoop.start: stopped game loop (interval id ${this.intvId})`);
        }

        /** registeres an updateable game element */
        public register(u: Updateable): void { this.elems.push(u); }

        /** removes a game element from update queue */
        public remove(u: Updateable | string): void {
                const id: string = ((typeof u == 'string') ? u : u.id);
                for (let i = 0; i < this.elems.length; ++i) {
                        if (this.elems[i]!.id == id) {
                                this.elems.splice(i,1);
                                return;
                        }
                }
        }
}
