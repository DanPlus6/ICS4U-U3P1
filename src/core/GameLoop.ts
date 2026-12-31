// ================================================
// game-loop manager, manages backend/non-visual updates of all game-elements
// ================================================


import { MGR_CFG } from '../MGR_CFG.ts';
import type { Updateable } from './Updateable.ts';


/** references to updateable game elements */
let elems: Updateable[];
/** game loop interval id, kept to clear interval if needed */
let intvId: ReturnType<typeof setTimeout>;

/** initialization status of the manager */
export let inst = false;
/** initialize the GameLoop manager */
export function init() {
        if (inst) return;

        elems = new Array<Updateable>();
        inst = true;
}

export function start(): void {
        if (!inst) {
                console.error("GameLoop.start: called but manager not init");
                return;
        }

        intvId = setInterval(
                () => elems.forEach((u: Updateable) => u.update()),
                MGR_CFG.TPS
        );
        console.info(`start: started game loop (interval id ${intvId})`);
}

export function stop(): void {
        if (!inst) {
                console.error("GameLoop.stop: called but manager not init");
                return;
        }

        clearInterval(intvId);
        console.log(`start: stopped game loop (interval id ${intvId})`);
}

/** registeres an updateable game element */
export function register(u: Updateable): boolean { 
        if (!inst) {
                console.error("GameLoop.register: called but manager not init");
                return false;
        }

        elems.push(u); 
        return true;
}

/** removes a game element from update queue */
export function remove(u: Updateable | string): void {
        if (!inst) {
                console.error("GameLoop.remove: called but manager not init");
                return;
        }

        const id: string = ((typeof u == 'string') ? u : u.id);

        for (let i = 0; i < elems.length; ++i) {
                if (elems[i]!.id == id) {
                        elems.splice(i,1);
                        return;
                }
        }
}
