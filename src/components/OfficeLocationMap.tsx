import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';

interface ResolvedPlace {
  lat: number;
  lng: number;
  formattedAddress?: string;
}

const GOTEGAON_SEARCH_QUERY = 'Gotegaon, District Narsinghpur, Madhya Pradesh 487118, India';
const MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=Gotegaon,+District+Narsinghpur,+Madhya+Pradesh+487118';

function GotegaonMapCanvas({ lang }: { lang: 'en' | 'hi' }) {
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || fetchedRef.current) return;
    fetchedRef.current = true;

    let cancelled = false;

    const resolveLocation = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: GOTEGAON_SEARCH_QUERY,
          fields: ['location', 'displayName', 'formattedAddress'],
        });

        if (cancelled) return;

        const firstPlace = response.places?.[0];
        const loc = firstPlace?.location;
        if (loc) {
          const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
          const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            setResolvedPlace({
              lat,
              lng,
              formattedAddress: firstPlace?.formattedAddress ?? undefined,
            });
            setStatus('ready');
            return;
          }
        }
        setStatus('error');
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
        setStatus('error');
      }
    };

    void resolveLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (status === 'loading') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F2EE] text-stone-600 p-6 text-center">
        <MapPin className="w-7 h-7 text-[#E65100] mb-2" aria-hidden="true" />
        <p className="text-sm font-semibold text-[#1A237E]">
          {lang === 'hi'
            ? 'गोटेगांव, जिला नरसिंहपुर मानचित्र लोड हो रहा है...'
            : 'Loading Gotegaon, District Narsinghpur map...'}
        </p>
      </div>
    );
  }

  if (status === 'error' || !resolvedPlace) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F2EE] text-stone-700 p-6 text-center">
        <MapPin className="w-8 h-8 text-[#E65100] mb-2" aria-hidden="true" />
        <p className="text-sm font-bold text-[#1A237E]">
          {lang === 'hi' ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
        </p>
        <p className="mt-1 text-xs text-stone-600 max-w-sm leading-relaxed">
          {lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address}
        </p>
        <a
          href={MAPS_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md"
        >
          <span>{lang === 'hi' ? 'गूगल मैप्स में खोलें' : 'Open in Google Maps'}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  const center = { lat: resolvedPlace.lat, lng: resolvedPlace.lng };

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={center}
      defaultZoom={14}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={center}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={lang === 'hi' ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
      >
        <Pin background="#E65100" borderColor="#1A237E" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-stone-900">
            <p className="text-xs font-bold text-[#1A237E]">
              {lang === 'hi' ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
            </p>
            <p className="mt-1 text-[11px] text-stone-600 leading-snug">
              {lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address}
            </p>
            <a
              href={MAPS_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#E65100] hover:underline"
            >
              <span>{lang === 'hi' ? 'दिशा-निर्देश देखें' : 'Get Directions'}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function OfficeLocationMap({ lang }: { lang: 'en' | 'hi' }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="w-full h-[360px] rounded-xl overflow-hidden border border-stone-200 bg-[#F4F2EE]">
      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['places', 'marker']}
          language="en"
          region="IN"
        >
          <GotegaonMapCanvas lang={lang} />
        </APIProvider>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <MapPin className="w-8 h-8 text-[#E65100] mb-2" aria-hidden="true" />
          <p className="text-sm font-bold text-[#1A237E]">
            {lang === 'hi' ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
          </p>
          <p className="mt-1 text-xs text-stone-600 max-w-sm leading-relaxed">
            {lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address}
          </p>
          <a
            href={MAPS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md"
          >
            <span>{lang === 'hi' ? 'गूगल मैप्स में गोटेगांव खोलें' : 'Open Gotegaon in Google Maps'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
