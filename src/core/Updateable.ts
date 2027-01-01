/** any game element that updates or changes in some way */
export interface Updateable {
        /** per tick callback for updating game element */
        update(): void;

        /** unique game element ID */
        get id(): string;
}
