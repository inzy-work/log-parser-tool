
import { parseLogLines } from '../lib/log_parser';
import { getLogStatics } from '../lib/log_statiscs';

describe('Log Parser ---------', () => {
    const sampleLines = [
        '/home 123.4.124.255',
        '/about 13.03.34.22',
        '/home 123.4.124.255'
    ];

    it('parses lines correctly', () => {
        const parsed = parseLogLines(sampleLines);
        expect(parsed.length).toBe(3);
        expect(parsed[0]).toEqual({ path: '/home', ip: '123.4.124.255' });
    });

    it('verify visits and unique views correctly', () => {
        const parsed = parseLogLines(sampleLines);
        const { visits, uniques } = getLogStatics(parsed);
        // console.log('testUniquesData', uniques)

        const testVisitData = visits.find(v => v.path === '/home');
        const testUniquesData = uniques.find(v => v.path === '/home');
        // console.log('testVisitData', testUniquesData)
        expect(testVisitData?.visits).toBe(2);
        expect(testUniquesData?.uniqueViews).toBe(1);
    });

});