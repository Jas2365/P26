import { Button } from "./classes.js";
import colors from "./colors.js";
import { Btn_Border } from "./constants.js";
import type { Rect } from "./types";

const HOME_rect: Rect = {
    x:20 ,
    y:300,
    w:50 , 
    h:30 ,
};

const Home_fn = () => {    
    console.log("home")
    
}

const rect_2:Rect = {
    x:20    *4 ,
    y:300,
    w:50 , 
    h:30 ,  
};
const rect_3:Rect = {
    x:20    *7 ,
    y:300,
    w:50 , 
    h:30 ,  
};
const rect_4:Rect = {
    x:20    *10 ,
    y:300,
    w:50 , 
    h:30 ,  
};
const rect_5:Rect = {
    x:20    *13 ,
    y:300,
    w:50 , 
    h:30 ,  
};


export const HOME_btn: Button = new Button(
                                            HOME_rect, 
                                            Btn_Border, 
                                            colors.aqua, 
                                            "HOME", 
                                            colors.aqua,
                                            13,
                                            Home_fn
                                        )
export const _btn2: Button = new Button(rect_2, Btn_Border, colors.aqua, "0", colors.aqua, 20)
export const _btn3: Button = new Button(rect_3, Btn_Border, colors.aqua, "1", colors.aqua, 20)
export const _btn4: Button = new Button(rect_4, Btn_Border, colors.aqua, "2", colors.aqua, 20)
export const _btn5: Button = new Button(rect_5, Btn_Border, colors.aqua, "3", colors.aqua, 20)
