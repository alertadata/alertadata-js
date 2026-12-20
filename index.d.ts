export interface Row { title: string; type: string; country_code: string; country: string; country_local: string; location: string; category: string; organisation: string; source: string; date: string; }
export interface SampleOptions { country?: string; type?: string; query?: string; limit?: number; fetch?: typeof fetch; }
export function summary(opts?: { fetch?: typeof fetch }): Promise<any>;
export function sample(opts?: SampleOptions): Promise<Row[]>;
export function toCsv(rows: Row[]): string;
export const FIELDS: string[];
