import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

const STUDIO_PLACE_QUERY =
  'Gulshan-e-Ravi Underpass, Umar Market, Samanabad Town, Lahore, Pakistan';

function StudioMapInner() {
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [studioPosition, setStudioPosition] = useState<LatLngLiteral | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [markerRef, markerEl] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || fetchedRef.current) return;
    fetchedRef.current = true;
    let cancelled = false;

    const resolveStudioCoordinates = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: STUDIO_PLACE_QUERY,
          fields: ['location', 'displayName', 'formattedAddress'],
          maxResultCount: 1,
        });
        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          setStudioPosition({
            lat: first.location.lat(),
            lng: first.location.lng(),
          });
        } else {
          setLookupError('Location coordinates unavailable.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive map preview temporarily unavailable.');
      }
    };

    void resolveStudioCoordinates();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return <StudioMapFallback />;
  }

  if (!studioPosition) {
    return (
      <div className="h-[340px] w-full rounded-sm border border-white/10 bg-[#111216] flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-6 h-6 text-[#C8A45D] mb-2" />
        <p className="text-sm text-[#D4D7DD]">Loading Gulshan-e-Ravi Studio Map...</p>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] w-full rounded-sm overflow-hidden border border-white/15 bg-[#111216]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={studioPosition}
        defaultZoom={15}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={studioPosition}
          title={STUDIO_INFO.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#C8A45D"
            borderColor="#08080A"
            glyphColor="#08080A"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && markerEl && (
          <InfoWindow anchor={markerEl} onCloseClick={() => setInfoOpen(false)} maxWidth={250}>
            <div className="text-[#09090B] p-1">
              <p className="font-bold text-sm leading-tight">{STUDIO_INFO.name}</p>
              <p className="text-xs text-neutral-700 mt-1 leading-snug">
                4-C, Urdu Nagar, Gulshan-e-Ravi, near Underpass &amp; Umar Market, Lahore
              </p>
              <a
                href={STUDIO_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs font-semibold text-amber-800 underline"
              >
                Open Directions
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function StudioMapFallback() {
  return (
    <div className="h-[340px] w-full rounded-sm border border-white/15 bg-gradient-to-br from-[#121318] via-[#0B0C0F] to-[#17140E] p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8A45D]">
          Studio Location · Lahore
        </p>
        <h4 className="mt-2 font-display text-lg font-semibold text-[#F5F5F7]">
          {STUDIO_INFO.name}
        </h4>
        <p className="mt-2 text-sm text-[#D4D7DD] leading-relaxed max-w-md">
          {STUDIO_INFO.address}
        </p>
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs text-[#9398A3]">{STUDIO_INFO.landmark}</span>
        <a
          href={STUDIO_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-sm btn-gold-metallic whitespace-nowrap"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export function StudioMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return <StudioMapFallback />;
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="en" region="PK">
      <StudioMapInner />
    </APIProvider>
  );
}
