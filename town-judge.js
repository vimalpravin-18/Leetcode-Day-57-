var findJudge = function(n, trust) {
    let indegree = new Array(n+1).fill(0);
    let outdegree = new Array(n+1).fill(0);

    for (let [a, b] of trust) {
        outdegree[a]++;
        indegree[b]++;
    }

    for (let i = 1; i <= n; i++) {
        if (indegree[i] === n-1 && outdegree[i] === 0) return i;
    }
    return -1;
};
