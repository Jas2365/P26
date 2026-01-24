import { 
    clear, 
    draw_rect, 
    draw_size_border,
} from "./rendering.js";
import "./event_listeners.js"
import colors from "./colors.js";
import { _btn2, _btn3, _btn4, _btn5, HOME_btn } from "./database.js";
import type { Rect } from "./types.js";

const scr_rect: Rect = {
    x:20,
    y:20,
    w:400,
    h:270,
}
const scr_rect2: Rect = {
    x:430,
    y:20,
    w:200,
    h:270,
}


const frame = () => {
    
    clear()
    
    draw_size_border(0, colors.white, 2)
    draw_size_border(2, colors.royal_blue, 4)
    draw_rect(scr_rect, colors.aqua,2)
    draw_rect(scr_rect2, colors.aqua,2)
    HOME_btn.draw()
    _btn2.draw()
    _btn3.draw()
    _btn4.draw()
    _btn5.draw()
   
    requestAnimationFrame(frame)
}
requestAnimationFrame(frame)