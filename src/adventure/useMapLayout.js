import { MAP_LAYOUTS } from '../content/mapPlaces'
import { useMediaQuery } from '../hooks/useMediaQuery'

/** Same limit as the CSS (40rem): under it, a phone held upright gets the tall map */
export const NARROW_SCREEN = '(max-width: 40rem)'

/** The map drawing for this screen: the tall one on a phone, the wide one elsewhere */
export function useMapLayout() {
	return MAP_LAYOUTS[useMediaQuery(NARROW_SCREEN) ? 'tall' : 'wide']
}
