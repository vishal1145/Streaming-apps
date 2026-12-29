export type BarChartProps = Readonly<{
  label: string;
  values: readonly number[];
  unit: string;
  axisLabels: readonly string[];
}>;

export type RankedShare = Readonly<{ name: string; percent: number }>;

export type RankedSharesProps = Readonly<{ shares: readonly RankedShare[] }>;

export type RulerProps = Readonly<{ label: string; percent: number }>;
