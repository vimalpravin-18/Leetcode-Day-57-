var possibleBipartition = function(n, dislikes) {
    let graph = Array.from({length: n+1}, () => []);
    for (let [a, b] of dislikes) {
        graph[a].push(b);
        graph[b].push(a);
    }
    let colors = new Array(n+1).fill(0);

    const dfs = (node, color) => {
        if (colors[node] !== 0) return colors[node] === color;
        colors[node] = color;
        for (let nei of graph[node]) {
            if (!dfs(nei, -color)) return false;
        }
        return true;
    };

    for (let i = 1; i <= n; i++) {
        if (colors[i] === 0 && !dfs(i, 1)) return false;
    }
    return true;
};
