import { HOME_btn } from "./database.js";
import { screen_canva } from "./rendering.js";

screen_canva.addEventListener("click", (e) => {

    const rect: DOMRect = screen_canva.getBoundingClientRect();
    const scale_x = screen_canva.width / rect.width;
    const scale_y = screen_canva.height / rect.height

    const x = (e.clientX - rect.left) * scale_x;
    const y = (e.clientY - rect.top) * scale_y;

    if(HOME_btn.contains(x,y)){
        HOME_btn.handle_click()
    }
    console.log(x,y)
    
})