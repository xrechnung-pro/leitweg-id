export interface LeitwegResult {
  valid: boolean;
  parts?: { grob: string; fein: string | null; pruefziffer: string };
  expected?: string;
  code?: 'PARTS' | 'GROB' | 'FEIN' | 'FORMAT' | 'CHECKSUM';
  reason?: string;
}
export function parseLeitwegId(raw: string): LeitwegResult;
export function isValidLeitwegId(raw: string): boolean;
export function checkDigits(grob: string, fein?: string): string;
