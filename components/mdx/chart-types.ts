export interface ChartSeries {
  readonly key: string;
  readonly label?: string;
}

/**
 * Chart spec written in a post. Two shapes are accepted:
 * - full: `xKey`, `series` and `data` rows;
 * - simple: `data` rows of `{ label, value }` plus an optional `unit` (the tech posts use this one).
 */
export interface ChartSpec {
  readonly type?: 'bar' | 'line';
  readonly title?: string;
  readonly unit?: string;
  readonly xKey?: string;
  readonly series?: readonly ChartSeries[];
  readonly data: readonly Record<string, string | number>[];
  readonly note?: string;
}

export interface ResolvedChart {
  readonly type: 'bar' | 'line';
  readonly xKey: string;
  readonly series: readonly ChartSeries[];
  readonly data: readonly Record<string, string | number>[];
}

/** Fills in the simple shape: x is `label`, the one series is `value`, named after the unit. */
export function resolveChart(spec: ChartSpec): ResolvedChart {
  return {
    type: spec.type ?? 'bar',
    xKey: spec.xKey ?? 'label',
    series:
      spec.series && spec.series.length > 0 ? spec.series : [{ key: 'value', label: spec.unit ?? 'Value' }],
    data: spec.data,
  };
}

/** Series colours that read on both the light and the dark background. */
export const CHART_COLORS: readonly string[] = ['#2563eb', '#d97706', '#059669', '#db2777', '#7c3aed'];
