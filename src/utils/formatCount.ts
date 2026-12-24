const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const formatCount = (value: number) => compact.format(value);

/** A handful of stars says nothing, so small counts are not shown. */
export const MIN_STARS = 100;
