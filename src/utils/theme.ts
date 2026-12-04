/**
 * The brand green, in one place.
 *
 * `primary` is read from content/data/style.json, which is also what
 * tailwind.config.js feeds into the Tailwind theme. That means
 * `bg-primary`, `text-primary`, `border-primary` and this constant can
 * never drift apart.
 *
 * Before this module, the green was written as a literal hex in ~13
 * components, so changing style.json changed only part of the site: the
 * theme token moved while the hardcoded classes stayed on the old green.
 * This is the same colour as style.json's primary and was chosen to clear
 * WCAG AA (4.91:1 on white, and white on it).
 */
import style from '../../content/data/style.json';

export const PRIMARY: string = style.primary;
