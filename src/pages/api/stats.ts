import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';
import { parseLogLines } from '@/lib/log_parser';
import { getLogStatics } from '@/lib/log_statiscs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        const logPath = path.join(process.cwd(), 'src/data/web.log');
        const tempFile = await fs.readFile(logPath, 'utf-8');

        const lines = tempFile.split('\n').filter(Boolean);
        const entries = parseLogLines(lines);
        const data = getLogStatics(entries);

        fs.unlink(logPath);
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'Could not read log file', details: err });
    }
}