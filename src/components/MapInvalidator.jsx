import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

/**
 * This component fixes the classic Leaflet-in-React bug where
 * the map container size isn't known at render time, causing
 * blank/white tiles and broken zoom.
 *
 * It calls map.invalidateSize() after mount and on window resize.
 */
export default function MapInvalidator() {
  const map = useMap();

  useEffect(() => {
    // Give the DOM a moment to settle, then tell Leaflet to recalculate
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);

    // Also fix on window resize
    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [map]);

  return null;
}
