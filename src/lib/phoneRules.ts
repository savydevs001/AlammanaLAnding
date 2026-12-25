/** Phone rules with one change: Pakistani numbers stop at 10 digits after +92. The library allows
 *  12, the length of a few special service numbers, so extra digits got through while typing.
 *  Used only to limit typing; whether a number is valid is still decided by the full rules. */
import full from 'libphonenumber-js/min/metadata';

const PK_LENGTHS = 3; // position of "possible lengths" in a country's rules
const pk = [...(full.countries.PK as unknown as unknown[])];
pk[PK_LENGTHS] = (pk[PK_LENGTHS] as number[]).filter((n) => n <= 10);

export const phoneTypingRules = { ...full, countries: { ...full.countries, PK: pk } } as unknown as typeof full;
