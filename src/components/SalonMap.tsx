import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {SALON_INFO} from '../data/salonData';

const MAPS_API_KEY =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  (typeof __FALLBACK_MAPS_API_KEY__ !== 'undefined'
    ? __FALLBACK_MAPS_API_KEY__
    : '');

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  title: string;
  address: string;
  mapsUri: string;
}

function SalonMapFallback({reason}: {reason: string}) {
  return (
    <div className="w-full h-[400px] sm:h-[440px] bg-[#E9DFD2]/60 border border-[#B9AA9A]/35 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-12 h-12 bg-[#F8F5F0] border border-[#E9DFD2] flex items-center justify-center mb-4">
        <MapPin className="w-5 h-5 text-[#B99A70]" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-2xl text-[#30251F]">{SALON_INFO.name}</h3>
      <p className="mt-2 text-sm text-[#5E4F46] max-w-md leading-relaxed">
        {SALON_INFO.address}
      </p>
      <p className="mt-2 text-xs text-[#5E4F46]/80">{reason}</p>
      <a
        href={SALON_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F8F5F0] bg-[#30251F] hover:bg-[#46362E] transition-colors"
      >
        <span>Open in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5 text-[#B99A70]" strokeWidth={1.5} />
      </a>
    </div>
  );
}

function SalonMapCanvas({quotaExceeded}: {quotaExceeded: boolean}) {
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupState, setLookupState] = useState<
    'loading' | 'ready' | 'unavailable'
  >('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (!placesLib || quotaExceeded) return;

    let cancelled = false;

    async function locateSalon() {
      if (!placesLib) return;
      setLookupState('loading');

      const queries = [
        'Sam Beauty Salon, Ayub Shah Road, Mohra Wali, Taxila, 47080, Pakistan',
        'Ayub Shah Road, Mohra Wali, Taxila, 47080, Pakistan',
        'Taxila, 47080, Pakistan',
      ];

      for (const textQuery of queries) {
        try {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: [
              'location',
              'displayName',
              'formattedAddress',
              'googleMapsURI',
            ],
            maxResultCount: 1,
            region: 'PK',
          });

          const first = response?.places?.[0];
          if (first?.location && !cancelled) {
            setResolvedPlace({
              location: {
                lat: first.location.lat(),
                lng: first.location.lng(),
              },
              title: SALON_INFO.name,
              address: first.formattedAddress || SALON_INFO.address,
              mapsUri: first.googleMapsURI || SALON_INFO.googleMapsUrl,
            });
            setLookupState('ready');
            return;
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('OVER_QUERY_LIMIT') ||
            msg.includes('429') ||
            msg.includes('Quota')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            if (!cancelled) setLookupState('unavailable');
            return;
          }
        }
      }

      if (!cancelled) {
        setLookupState('unavailable');
      }
    }

    locateSalon();

    return () => {
      cancelled = true;
    };
  }, [placesLib, quotaExceeded]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  if (quotaExceeded || lookupState === 'unavailable') {
    return (
      <SalonMapFallback reason="View our exact Taxila address directly in Google Maps." />
    );
  }

  if (lookupState === 'loading' || !resolvedPlace) {
    return (
      <div className="w-full h-[400px] sm:h-[440px] bg-[#E9DFD2]/50 border border-[#B9AA9A]/35 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-5 h-5 text-[#B99A70] mb-3" strokeWidth={1.5} />
        <p className="text-sm text-[#5E4F46]">
          Locating {SALON_INFO.name} in Taxila...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] sm:h-[440px] border border-[#B9AA9A]/35 overflow-hidden bg-[#E9DFD2]/40">
      <GoogleMap
        defaultCenter={resolvedPlace.location}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          title={resolvedPlace.title}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#30251F"
            borderColor="#B99A70"
            glyphColor="#E9DFD2"
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={handleCloseInfo}
          >
            <div className="p-1 text-[#30251F]">
              <p className="font-serif text-base font-semibold">
                {resolvedPlace.title}
              </p>
              <p className="text-xs text-[#5E4F46] mt-1 leading-relaxed">
                {SALON_INFO.address}
              </p>
              <a
                href={resolvedPlace.mapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[#B99A70] underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function SalonMap({quotaExceeded}: {quotaExceeded: boolean}) {
  if (!MAPS_API_KEY) {
    return (
      <SalonMapFallback reason="Open Google Maps to view directions to Mohra Wali, Taxila." />
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="en"
      region="PK"
    >
      <SalonMapCanvas quotaExceeded={quotaExceeded} />
    </APIProvider>
  );
}
