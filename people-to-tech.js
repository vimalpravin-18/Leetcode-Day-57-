var minimumTeachings = function(n, languages, friendships) {
    // Step 1: convert each person's language list into a Set for fast lookup
    let langSets = languages.map(l => new Set(l));

    // Step 2: find problematic people (friends who can't communicate)
    let problematic = new Set();

    for (let [u, v] of friendships) {
        u -= 1; // make 0-based
        v -= 1;
        // if no common language
        let canCommunicate = false;
        for (let lang of langSets[u]) {
            if (langSets[v].has(lang)) {
                canCommunicate = true;
                break;
            }
        }
        if (!canCommunicate) {
            problematic.add(u);
            problematic.add(v);
        }
    }

    // Step 3: if no problematic friendship, no need to teach
    if (problematic.size === 0) return 0;

    // Step 4: Try teaching each language
    let minTeach = Infinity;
    for (let lang = 1; lang <= n; lang++) {
        let count = 0;
        for (let person of problematic) {
            if (!langSets[person].has(lang)) {
                count++; // this person needs to be taught this language
            }
        }
        minTeach = Math.min(minTeach, count);
    }

    return minTeach;
};

// Example test
let n = 2;
let languages = [[1],[2],[1,2]];
let friendships = [[1,2],[1,3],[2,3]];
console.log(minimumTeachings(n, languages, friendships)); // 1
