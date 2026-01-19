import { Btn_Border, Btn_Filled } from "./constants.js";
import { draw_rect, fill_rect, fill_text } from "./rendering.js";
import type { Button_Type, Color, Rect } from "./types";

export class Button {
    
    constructor(
        public rect: Rect,
        public btn_type: Button_Type,
        public color: Color,
        public label?: string,
        public text_color?: Color,
        public font_size?: number,
        public on_click?: () => void
    ) {}

    contains(x:number, y:number): boolean {
        return (
            x >= this.rect.x && x <= this.rect.x + this.rect.w
        &&  y >= this.rect.y && y <= this.rect.y + this.rect.h
        );
    }

    draw(): void {
        if (this.btn_type & Btn_Border)
            draw_rect(this.rect, this.color);
        if (this.btn_type & Btn_Filled)
            fill_rect(this.rect, this.color);

        if (this.label != null) {
            const text_color = this.text_color ?? "#000";
            const font_size  = this.font_size ?? 10;
            fill_text(this.label, this.rect, text_color, "Arial", font_size, "center", "middle");
        }
    }

    handle_click() {
        if(this.on_click){
            this.on_click()
        }
    }
}
