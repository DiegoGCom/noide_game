export const CollisionLayers = {
    DEFAULT: 1 << 0,      // 1
    WALL: 1 << 1,         // 2
    BRICK: 1 << 2,        // 4
    PADDLE: 1 << 3,       // 8
    BALL: 1 << 4,         // 16
    POWER_UP: 1 << 5,     // 32
    BULLET: 1 << 6,       // 64
    ENEMY_BULLET: 1 << 7, // 128

    // Máscaras predefinidas
    ALL: 0xFFFFFFFF,      // Colisiona con todo
    NONE: 0,              // No colisiona con nada

    MASK: {
        WALL: (1 << 2) | (1 << 3) | (1 << 4) | (1 << 6),
        BRICK: (1 << 1) | (1 << 4) | (1 << 6),                   // BALL, BULLET
        PADDLE: (1 << 1) | (1 << 4) | (1 << 5) | (1 << 6) | (1 << 7),       // WALL, BALL, POWER_UP
        BALL: (1 << 1) | (1 << 2) | (1 << 3),         // WALL, BRICK, PADDLE
        POWER_UP: (1 << 1) | (1 << 3),                // WALL, PADDLE
        BULLET: (1 << 1) | (1 << 2),                  // WALL, BRICK
        ENEMY_BULLET: (1 << 1) | (1 << 3)             // WALL, PADDLE

    },

    PLAYER_OBJECTS: (1 << 3) | (1 << 4) | (1 << 6),
    ENEMY_OBJECTS: (1 << 2) | (1 << 7),
};

// Función para crear máscaras personalizadas
export function createMask(...layers) {
    return layers.reduce((mask, layer) => mask | layer, 0);
}