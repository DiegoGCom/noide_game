export function setupLevel3(children) {

    const bricks = [children].sort((a, b) => b.position.y - a.position.y);

    for (let i = bricks[0].length - 1; i > 0; i--) {
        const current = bricks[0][i];
        const next = bricks[0][i - 1];

        current.onDestroy = () => next.unlock();
        next.lock();
    }
}

export function setupLevel5(children) {
 //-Aqui va la lógica del nivel 5
}