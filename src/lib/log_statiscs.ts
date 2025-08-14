
export function getLogStatics(entries: any[]) {
    const visitCount = {};
    const uniqueCount = {};

    entries.forEach(({ path, ip }) => {
        visitCount[path] = (typeof visitCount[path] == "number" ? visitCount[path] :  0) + 1;

        if (!uniqueCount[path])
            uniqueCount[path] = new Set();
        uniqueCount[path].add(ip);
    });

    const uniqueSorted = Object.entries(uniqueCount)
        .map(
            ([path, ips]) => ({ path, uniqueViews: ips.size })
        )
        .sort(
            (a, b) => b.uniqueViews - a.uniqueViews
        );

    const visitsSorted = Object.entries(visitCount)
        .map(([path, count]) => ({ path, visits: count }))
        .sort((a, b) => b.visits - a.visits);

    return { visits: visitsSorted, uniques: uniqueSorted };
}