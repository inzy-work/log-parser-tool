
export function getLogStatics(entries: any[]) {
    const visitCount = {};
    const uniqueCount = {};

    entries.forEach(({ path, ip }) => {
        // console.log('path--', path)
        visitCount[path] = (typeof visitCount[path] == "number" ? visitCount[path] :  0) + 1;

        if (!uniqueCount[path])
            uniqueCount[path] = new Set();
        uniqueCount[path].add(ip);
    });

    // console.log('visitCount', visitCount)
    // console.log('uniqueCount', uniqueCount)

    const uniqueSorted = Object.entries(uniqueCount)
        .map(
            ([path, ips]) => ({ path, uniqueViews: ips.size })
        )
        .sort(
            (a, b) => b.uniqueViews - a.uniqueViews
        );
    // console.log('uniques sorted --- ', uniqueSorted)

    const visitsSorted = Object.entries(visitCount)
        .map(([path, count]) => ({ path, visits: count }))
        .sort((a, b) => b.visits - a.visits);
    // console.log('visitCount sorted --- ', visitsSorted)

    return { visits: visitsSorted, uniques: uniqueSorted };
}