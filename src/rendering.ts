import colors from "./colors.js"
import type { 
    Pos2,
    Color,
    Rect,
} from "./types" 

const width:  number = 1300 / 2 // 650
const height: number = 700  / 2 // 350

const dpr = window.devicePixelRatio || 1;
export const screen_canva = document.getElementById("screen_canva") as HTMLCanvasElement
// const bounding_rect = screen_canva.getBoundingClientRect();

screen_canva.width = width * dpr
screen_canva.height = height * dpr 

export const screen_ctx = screen_canva.getContext("2d")  as CanvasRenderingContext2D
screen_ctx.scale(dpr, dpr);
export const clear = (): void => {
    screen_ctx.fillStyle = colors.black
    screen_ctx.fillRect(0,0, width,height)
}
 
export const draw_pixel = (pos: Pos2, color: Color = colors.aqua):void => {
    screen_ctx.fillStyle = color
    screen_ctx.fillRect(pos.x , pos.y, 1, 1)
} 

export const draw_rect = (rect: Rect, color: Color = colors.aqua, thickness: number = 2): void=> {
    screen_ctx.lineWidth = thickness
    screen_ctx.strokeStyle = color
    screen_ctx.strokeRect( rect.x, rect.y, rect.w, rect.h)
}
export const draw_size_border = ( size: number   , color: Color = colors.aqua, thickness: number = 2) => {
    const x = 0 + size
    const y = 0 + size
    const w = width  - ( 2 * size )
    const h = height - ( 2 * size )

    draw_rect({x: x, y: y, w: w, h: h}, color, thickness)
}

export const fill_rect = (rect: Rect, color: Color = colors.aqua) => {
    screen_ctx.fillStyle = color
    screen_ctx.fillRect( rect.x, rect.y, rect.w, rect.h )
}   

export const fill_text = (
    label:string = "",
    rect:Rect,
    fill_style : Color,
    font_family: string = "Arial",
    font_size:number = 10,
    text_align:CanvasTextAlign,
    text_baseline:CanvasTextBaseline
) => {
    screen_ctx.fillStyle = fill_style
    screen_ctx.font = `${font_size}px ${font_family}`
    screen_ctx.textAlign = text_align
    screen_ctx.textBaseline = text_baseline 
    
    const center_x = rect.x + rect.w /2
    const center_y = rect.y + rect.h /2
    
    screen_ctx.fillText(label,center_x,center_y)
}