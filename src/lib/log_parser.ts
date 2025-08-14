
export function parseLogLines(lines: string[]): any[] {
    return lines.map(line => {
        const [path, ip] = line.trim().split(/\s+/);
        // console.log('path, ip', path, ip)
        if(isValidIP(ip))
            return { path, ip };
    }).filter(e => e.path && e.ip);
}


export function isValidIP(ip: string): boolean {
    // validate with RE
    // if(/^(\{1,3}\.){3}$/.test(ip))
    return true;
}
// }