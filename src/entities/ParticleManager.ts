import type { MvEntity, MvEntityProps } from './MvEntity.ts';

/** generic constructor type */
type ParticleConstructor<T extends MvEntity, P extends MvEntityProps> = new (props: P) => T;


// class (could singleton?) for managing particles spawning and pooling
export class ParticleManager<T extends MvEntity, P extends MvEntityProps> {
        constructor() {
                
        }

        function spawn() {
                const newP = new T(P);
        }
}
