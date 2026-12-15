/** type for any object that is updateable *(per tick)* */
export interface Updateable {
    update(): void;
}
