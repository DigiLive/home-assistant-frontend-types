import type { TooltipPositionCallback } from "echarts/types/dist/shared";
export declare const TOOLTIP_GAP_PX = 12;
export declare const TOOLTIP_TOP_OFFSET_PX = 10;
/**
 * Pins the tooltip near the top of the chart and offsets it horizontally
 * from the cursor so it never covers the data point being inspected.
 * For axis-trigger time-series tooltips where the cursor's Y is uncorrelated
 * with the displayed content.
 */
export declare const sideTooltipPosition: TooltipPositionCallback;
/**
 * Offsets the tooltip horizontally from the cursor and keeps it level with it.
 * For item-trigger tooltips where the cursor's row is what the tooltip shows.
 */
export declare const itemTooltipPosition: TooltipPositionCallback;
export declare const WINDOW_MARGIN_PX = 8;
/**
 * ECharts' default placement (or the chart-confined one), moved into the
 * window when it would leave it. The other side of the cursor is tried before
 * clamping, below first vertically. A tooltip taller than the window starts at
 * its top. A confined tooltip stays in the chart, leaving it only as far as the
 * window needs.
 */
export declare const windowTooltipPosition: (getChartRect: () => DOMRect | undefined, confine: boolean) => TooltipPositionCallback;
