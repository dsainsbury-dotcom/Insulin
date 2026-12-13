# CGM review - 13 December 2026

Reviewed the supplied Dexcom Clarity PDF, Clarity CSV and ICR Meal Dashboard export. The raw exports are not included in this review note.

## Clarity summary

Report window: 30 November-13 December 2026. The Clarity PDF reports 85% time in 3.9-10.0 mmol/L, mean 7.4 mmol/L, GMI 6.5%, CV 29.1%, 11% high, 0% very high, 2% low and 2% very low. Its preceding 14-day comparison (16-29 November) reports TIR 83%, mean 8.0, GMI 6.7%, CV 28.3%, 15% high and 2% very high; low categories round to 0%.

The PDF reports sensor active as 95% on its Overview page and 96.3% on its AGP page. This discrepancy is retained. The CSV has 3,816 EGV rows through 13 December 18:08 local: 3,756 numeric and 60 categorical "Low" values. For average/CV checks, the categorical values were represented as 2.2 mmol/L to match the established review convention; this is a floor proxy, not an exact glucose measurement. This reproduces approximately 85.64% TIR, mean 7.417 mmol/L and CV 29.07%, consistent with the PDF's rounded summary.

## Sensor-failure sensitivity

Darren identifies the prolonged overnight run on 3 December, 01:43-08:52 local, as sensor failure rather than a true low. The PDF also has a note on 3 December stating "Sensor error low is false." The CSV contains 84 EGV rows in the identified interval. Preserve all official Clarity results above. A separate sensitivity calculation omitting only those 84 rows gives 87.57% TIR, mean 7.531 mmol/L and CV 27.08%, with 70 remaining readings below 3.9 mmol/L and two below 3.0 mmol/L. This omits readings and does not infer the true glucose during the sensor failure. Other low readings are not automatically excluded.

## Meal and insulin-log coverage

The app export contains 194 meal records and 13 context records across 24 August-9 December. Six app meals fall in 30 November-13 December; all record ICR denominator 15. Clarity lists three meal events in this period. On 30 November, the 92g app meal and 92g Clarity event align at 6U; the 120g meal is 8U in the app versus 9U in Clarity. A 60g Clarity meal on 6 December has no matching app meal in the supplied export. These are differences between records; they do not prove a missed meal, missed injection or dosing error.

## Interpretation boundaries

The two periods are equal length and consecutive. TIR, mean and GMI improve modestly; CV rises slightly. Time below 3.9 is 4% in the unadjusted report and is heavily affected by the identified sensor-failure episode. Generic Clarity Type 1/Type 2 reference bands are not individualized Type 3c targets. The sparse and partly unmatched meal/insulin records do not establish ICR suitability or justify changing insulin settings.