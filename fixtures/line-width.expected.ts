export function describeRow(
  firstColumn: string,
  secondColumn: string,
  total: number,
): string {
  const label: string = [firstColumn, secondColumn, String(total)]
    .filter(Boolean)
    .join(', ');
  return label;
}

export const EIGHTY_COLUMNS: number = Math.max(1000000, 2000000, 3000000, 4000);

export const EIGHTY_ONE_COLUMNS: number = Math.max(
  1000000,
  2000000,
  3000000,
  4,
);
