/**
 * The brand greens, in one place.
 *
 * `primary` is read from content/data/style.json, which is also what
 * tailwind.config.js feeds into the Tailwind theme. That means
 * `bg-primary`, `text-primary`, `border-primary` and this constant can
 * never drift apart.
 *
 * Before this module, the green was written as a literal hex in ~13
 * components, so changing style.json changed only part of the site: the
 * theme token moved while the hardcoded classes stayed on the old green.
 *
 * There are two greens, not one:
 *
 * - PRIMARY is the vivid brand green (#00a920, 3.14:1 on white). It is for
 *   large text and UI shapes only: borders, rules, dots, the 48px price.
 * - PRIMARY_TEXT is the deep companion (#007f26, 5.17:1 on white). It is for
 *   normal-size green text on white, and for white text on a green surface.
 *
 * One green for both jobs is what made the old #5ebb46 fail AA at 2.42:1.
 */
import style from '../../content/data/style.json';
import brandColors from './brand-colors.json';

export const PRIMARY: string = style.primary;
export const PRIMARY_TEXT: string = brandColors.primaryText;
export const PRIMARY_TEXT_HOVER: string = brandColors.primaryTextHover;
