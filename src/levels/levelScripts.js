export function setupLevel3(children) {

    const bricks = [children].sort((a, b) => b.position.y - a.position.y);

   // console.log(bricks[0]);
    

    for (let i = bricks[0].length-1; i > 0 ; i--) {
        const current = bricks[0][i];
        const next = bricks[0][i - 1];
        console.log(next);
        
        current.onDestroy = () => next.unlock();
        next.lock();
    }

}