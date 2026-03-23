import React, { useState, useCallback, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, useMapsLibrary, useMap } from '@vis.gl/react-google-maps';
import { Search } from 'lucide-react';
import { NUCLEAR_POWERS } from '../utils/physics';

// Custom Circle component for @vis.gl/react-google-maps
const Circle = (props) => {
    const map = useMap();
    const circleRef = useRef(null);

    useEffect(() => {
        if (!map || !window.google) return;

        const circle = new window.google.maps.Circle({
            ...props.options,
            map,
            center: props.center,
            radius: props.radius,
        });

        circleRef.current = circle;

        return () => {
            if (circleRef.current) {
                circleRef.current.setMap(null);
            }
        };
    }, [map, props.center, props.radius, JSON.stringify(props.options)]);

    return null;
};

// Custom Polygon component for @vis.gl/react-google-maps
const Polygon = (props) => {
    const map = useMap();
    const polygonRef = useRef(null);

    useEffect(() => {
        if (!map || !window.google) return;

        const polygon = new window.google.maps.Polygon({
            ...props.options,
            map,
            paths: props.paths,
        });

        polygonRef.current = polygon;

        return () => {
            if (polygonRef.current) {
                polygonRef.current.setMap(null);
            }
        };
    }, [map, JSON.stringify(props.paths), JSON.stringify(props.options)]);

    return null;
};

const mapStyles = [
    { elementType: "geometry", stylers: [{ color: "#000000" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#000000" }, { weight: 3 }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#00ff41" }, { weight: 1 }] },
    {
        featureType: "administrative",
        elementType: "geometry.stroke",
        stylers: [{ color: "#002200" }],
    },
    {
        featureType: "landscape",
        elementType: "geometry.fill",
        stylers: [{ color: "#000a00" }],
    },
    {
        featureType: "poi",
        elementType: "labels",
        stylers: [{ visibility: "off" }],
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#001100" }],
    },
    {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#00ff41" }],
    },
    {
        featureType: "transit",
        stylers: [{ visibility: "off" }],
    },
    {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#001a00" }],
    },
    // Emphasize boundaries and important lines with neon outlines
    {
        featureType: "administrative",
        elementType: "labels.text.fill",
        stylers: [{ color: "#00ff41" }],
    },
];

const PlaceAutocomplete = ({ onPlaceSelect }) => {
    const [inputValue, setInputValue] = useState("");
    const inputRef = useRef(null);
    const places = useMapsLibrary("places");
    const map = useMap();

    useEffect(() => {
        if (!places || !inputRef.current || !map) return;

        const options = {
            fields: ["geometry", "name", "formatted_address"],
        };

        const autocomplete = new places.Autocomplete(inputRef.current, options);

        autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            if (place.geometry?.location) {
                const location = place.geometry.location;
                onPlaceSelect(location);
                map.setCenter(location);
                map.setZoom(13);
                setInputValue("");
            }
        });
    }, [places, onPlaceSelect, map]);

    return (
        <div className="search-container font-mono">
            <Search size={16} className="search-icon" />
            <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="INTEL_SEARCH_LOCATION..."
                className="search-input"
            />
        </div>
    );
};

const NATION_COORDS = {
    "USA": { lat: 38.8977, lng: -77.0365 },
    "RUS": { lat: 55.7558, lng: 37.6173 },
    "CHN": { lat: 39.9042, lng: 116.4074 },
    "FRA": { lat: 48.8566, lng: 2.3522 },
    "UK": { lat: 51.5074, lng: -0.1278 },
    "PK": { lat: 33.6844, lng: 73.0479 },
    "IND": { lat: 28.6139, lng: 77.2090 },
    "ISR": { lat: 31.7683, lng: 35.2137 },
    "NK": { lat: 39.0392, lng: 125.7625 }
};

const BlastZones = ({ center, zones }) => {
    return (
        <>
            <Circle
                center={center}
                radius={zones.fireball * 1000}
                options={{
                    fillColor: '#ffff66',
                    fillOpacity: 0.6,
                    strokeColor: '#ffd800',
                    strokeOpacity: 0.9,
                    strokeWeight: 2
                }}
            />
            <Circle
                center={center}
                radius={zones.heavyBlast * 1000}
                options={{
                    fillColor: '#ffea00',
                    fillOpacity: 0.35,
                    strokeColor: '#ffdd00',
                    strokeOpacity: 0.85,
                    strokeWeight: 2
                }}
            />
            <Circle
                center={center}
                radius={zones.thermal * 1000}
                options={{
                    fillColor: '#00ff41',
                    fillOpacity: 0.18,
                    strokeColor: '#00ff41',
                    strokeOpacity: 0.7,
                    strokeWeight: 1
                }}
            />
        </>
    );
};

const MapInterface = ({ onLocationSelect, impactPoint, zones, impactStats }) => {
    const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    const [center] = useState({ lat: 20, lng: 0 });
    const [zoom] = useState(2);

    const handleMapClick = useCallback((e) => {
        if (e.detail?.latLng) {
            onLocationSelect(e.detail.latLng);
        }
    }, [onLocationSelect]);

    if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
        return (
            <div className="map-placeholder glass-panel">
                <div className="map-overlay">
                    <div className="scanline"></div>
                    <div className="grid-overlay"></div>
                    <div className="map-content">
                        <h2 className="font-display">API KEY ERROR</h2>
                        <p className="font-mono">Verification failed. Check your .env configuration.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
            <div className="matrix-dot-overlay"></div>
            <div className="scanline"></div>
            <APIProvider apiKey={API_KEY}>
                <Map
                    style={{ width: '100%', height: '100%' }}
                    defaultCenter={center}
                    defaultZoom={zoom}
                    gestureHandling={'greedy'}
                    disableDefaultUI={true}
                    onClick={handleMapClick}
                    styles={mapStyles}
                    mapId="tactical-matrix-v1"
                >
                    <PlaceAutocomplete onPlaceSelect={onLocationSelect} />

                    {Object.entries(NATION_COORDS).map(([key, pos]) => (
                        <AdvancedMarker
                            key={key}
                            position={pos}
                            title={`${NUCLEAR_POWERS[key]?.name} Intelligence Report`}
                        >
                            <div className="tactical-label">
                                {key}: {NUCLEAR_POWERS[key]?.arsenal}
                            </div>
                            <Pin
                                background={'#000'}
                                borderColor={'#00ff41'}
                                glyphColor={'#00ff41'}
                                scale={0.7}
                            />
                        </AdvancedMarker>
                    ))}

                    {impactPoint && (
                        <>
                            {/* radiation glow overlay sits above the map for dramatic effect */}
                            <div className="radiation-glow" />

                            <AdvancedMarker position={impactPoint}>
                                <div className="impact-pin"></div>
                            </AdvancedMarker>

                            {zones && impactStats?.defenseStatus !== "INTERCEPTED_BY_ABMS" && (
                                <>
                                    <BlastZones center={impactPoint} zones={zones} />
                                    {impactStats.falloutPlume && (
                                        <Polygon
                                            paths={impactStats.falloutPlume}
                                            options={{
                                                fillColor: '#ffff66',
                                                fillOpacity: 0.22,
                                                strokeColor: '#ffd800',
                                                strokeOpacity: 0.8,
                                                strokeWeight: 1,
                                                geodesic: true
                                            }}
                                        />
                                    )}
                                </>
                            )}
                        </>
                    )}
                </Map>
            </APIProvider>

            {!impactPoint && (
                <div className="map-hint font-mono">
                    [ CLICK TO DROP HYPOTHETICAL TARGET ]
                </div>
            )}

            <style>{`
                .matrix-dot-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: radial-gradient(rgba(0, 255, 65, 0.22) 1px, transparent 1px);
                    background-size: 12px 12px;
                    pointer-events: none;
                    z-index: 6;
                    mix-blend-mode: screen;
                    filter: drop-shadow(0 0 6px rgba(0,255,65,0.12));
                }

                .radiation-glow {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 7;
                    background: radial-gradient(circle at 50% 40%, rgba(255,255,102,0.45) 0%, rgba(255,204,0,0.25) 12%, rgba(0,255,65,0.06) 28%, transparent 50%);
                    animation: pulse 2000ms ease-in-out infinite;
                    mix-blend-mode: screen;
                }

                .search-container {
                    position: absolute;
                    top: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 400px;
                    max-width: 90%;
                    background: rgba(0, 5, 0, 0.8);
                    border: 1px solid var(--neon-green);
                    display: flex;
                    align-items: center;
                    padding: 0.5rem 1rem;
                    box-shadow: 0 0 20px rgba(0, 255, 65, 0.2);
                    z-index: 1000;
                }

                .search-icon {
                    color: var(--neon-green);
                    margin-right: 0.8rem;
                }

                .search-input {
                    background: transparent;
                    border: none;
                    color: var(--neon-green);
                    width: 100%;
                    outline: none;
                    font-size: 0.9rem;
                    letter-spacing: 0.1em;
                }

                .search-input::placeholder {
                    color: rgba(0, 255, 65, 0.4);
                }

                .map-hint {
                    position: absolute;
                    bottom: 2rem;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(0, 0, 0, 0.8);
                    color: var(--neon-green);
                    padding: 0.5rem 1rem;
                    border: 1px solid var(--neon-green);
                    pointer-events: none;
                    font-size: 0.8rem;
                    z-index: 10;
                    letter-spacing: 0.1em;
                }

                .pac-container {
                    background-color: rgba(0, 5, 0, 0.95);
                    border: 1px solid var(--neon-green);
                    font-family: 'JetBrains Mono', monospace;
                    margin-top: 5px;
                    box-shadow: 0 0 20px rgba(0, 255, 65, 0.2);
                }

                .pac-item {
                    border-top: 1px solid rgba(0, 255, 65, 0.1);
                    padding: 8px 10px;
                    color: var(--neon-green);
                    cursor: pointer;
                }

                .pac-item:hover {
                    background-color: rgba(0, 255, 65, 0.1);
                }

                .pac-item-query {
                    color: #fff;
                    font-size: 14px;
                }

                .pac-matched {
                    color: var(--neon-green);
                    text-decoration: underline;
                }

                .pac-icon {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default MapInterface;
