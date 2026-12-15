/** 
 * ObjectPool class to store all inactive objects 
 * Each O.P. manages all inactive objects for ONE Entity
 * For one Entity, there can store multiple states (e.g. Raw, vs. Cooked Steak)
 * Each ObjectPool should store the state of the Entity (if applicable), and the # of each different states
 */
export class ObjectPool{
        /** Stores all inactive objects in a map */
        private inactive: Map<string, number>;

        /** Creates the objectPool */
        constructor(obj: any[]){
                //Traverse through the inactive objects
                for (let i = 0; i < obj.length; i++){
                        if ("states" in obj[i]){
                                if (this.inactive.has(obj[i] as string + obj[i].state as string)){
                                        this.inactive.set(obj[i] as string + obj[i].state as string, (this.inactive.get(obj[i] as string + obj[i].state as string) as number) + 1);
                                }
                                else {
                                        this.inactive.set(obj[i] as string + obj[i].state as string, 0);
                                }
                        }
                        else {
                                if (this.inactive.has(obj[i] as string)){
                                        this.inactive.set(obj[i] as string, (this.inactive.get(obj[i] as string) as number) + 1);
                                }
                                else {
                                        this.inactive.set(obj[i] as string, 0);
                                }
                        }
                }
        }

        /** Adds an object into the object pool */
        public acquire(obj: any): any{
                if ("state" in obj){
                        if (this.inactive.has(obj as string + obj.state as string))
                }
        }

        /** Removes an object into the object pool */
        public release(obj: any): void{
                if ("state" in obj){
                        if (this.inactive.get(obj as string + obj.state as string) == 0){
                                this.inactive.delete(obj as string + obj.state as string);
                        }
                        else {
                                this.inactive.set(obj as string + obj.state as string, (this.inactive.get(obj as string + obj.state as string) as number) - 1);
                        }
                }
                else {
                        if (this.inactive.get(obj as string) == 0){
                                this.inactive.delete(obj as string);
                        }
                        else {
                                this.inactive.set(obj as string, (this.inactive.get(obj as string) as number) - 1);
                        }
                }
        }
}