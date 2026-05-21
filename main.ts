function roca () {
	
}
let sprite: game.LedSprite = null
let ROCA: game.LedSprite = null
let CUERPO_DE_DINOSAURIO = game.createSprite(4, 4)
let CABEZA_DE_DINOSAURIO = 0
for (let index = 0; index < 4; index++) {
    basic.pause(1000)
}
ROCA.change(LedSpriteProperty.X, -1)
if (sprite.isTouching(null)) {
    basic.showIcon(IconNames.Heart)
}
