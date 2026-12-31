/** any game element that updates or changes in some way */
export interface Updateable {
        /** per tick entrypoint method for updating game element */
        update(): void;

        /** unique game element ID */
        get id(): string;
}
