export class RenderLoop {
        private lastUpdateTime: number = 0;
        private deltaTime: number = 0;

        private updateTime(curTime: DOMHighResTimeStamp): void {
                this.deltaTime = (curTime - this.lastUpdateTime);
                this.lastUpdateTime = curTime;
        }

        private rerender(time: number): void {

        }

        // NOTE: we plan for the "View" layer and the actual "Game" layer to be separate
        // actual "Game" layer runs on a standard time system of 20 TPS like Minecraft, and since light game
        // there's no need to adjust TPS based on CPU load
        // ISSUE: TPS and FPS desync, player may look like it's at x,y location but actually be at a,b location
        // how do we remedy this?
        // A: don't decouple "View" and "Game" layer, force everything to run based on FPS
        // B: keep them decoupled
        // C: use calculations to predict location (view-to-game or game-to-view)
        // D: ignore the issue
}