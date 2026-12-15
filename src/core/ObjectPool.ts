/** ObjectPool class to store all inactive objects */
abstract class ObjectPool{
        /** Stores all inactive objects in a map */
        protected inactive: Map<string, any>;

        /** Creates the objectPool */
        constructor(obj: any[]){
                //Traverse through the inactive objects
                for (let i = 0; i < obj.length; i++){
                        //stores them in a Map
                        this.inactive.set(obj[i] as string, obj[i]);
                }
        }

        /** Adds an object into the object pool */
        public acquire(obj: any): any{
                this.inactive.set(obj as string, obj);
        }

        /** Removes an object into the object pool */
        public release(obj: any): void{
                this.inactive.delete(obj as string);
        }
}