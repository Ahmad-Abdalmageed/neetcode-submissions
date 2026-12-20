class CountSquares {
    constructor() {
        this.ptsCount = new Map();
        this.pts = [];
    }

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point) {
        let p = point.join(',')
        this.ptsCount.set(p, (this.ptsCount.get(p) || 0) + 1);
        this.pts.push(point);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point) {
        let res = 0;
        let [px, py] = point;
        for(let [x, y] of this.pts) {
            if(Math.abs(py - y) !== Math.abs(px - x) || x == px || y == py) continue;
            res += (this.ptsCount.get(`${x},${py}`) || 0) * (this.ptsCount.get(`${px},${y}`) || 0);
        }
        return res;
    }
}
