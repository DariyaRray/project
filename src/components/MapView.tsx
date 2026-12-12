import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Factory } from '@/data/factories';
import { CITY_CENTER } from '@/data/factories';
import type { WasteType } from '@/data/collectionPoints';
import { WASTE_TYPES, type CollectionPoint } from '@/data/collectionPoints';
import { computeMetrics, pollutionRadius, zoneColor } from '@/lib/calc';
import { investmentById, type Investments } from '@/lib/investments';

export type MapMode = 'pollution' | 'collection';

interface MapViewProps {
  mode: MapMode;
  factories: Factory[];
  selectedId: string;
  onSelect: (id: string) => void;
  investments: Investments;
  visibleTypes: Set<WasteType>;
  points: CollectionPoint[];
  onPointSelect?: (point: CollectionPoint) => void;
}

function factoryIcon(label: string, active: boolean) {
  return L.divIcon({
    className: '',
    html: `<div style="
      display:flex;align-items:center;justify-content:center;
      width:${active ? 38 : 30}px;height:${active ? 38 : 30}px;border-radius:9999px;
      background:${active ? '#1b654d' : '#144236'};color:#fff;
      font:600 ${active ? 12 : 10}px Manrope,sans-serif;
      border:3px solid #fff;box-shadow:0 2px 8px rgba(10,37,30,.45);">${label}</div>`,
    iconSize: [active ? 38 : 30, active ? 38 : 30],
    iconAnchor: [active ? 19 : 15, active ? 19 : 15],
  });
}

function pointIcon(type: WasteType) {
  const color = WASTE_TYPES[type].color;
  const letter = { plastic: 'П', glass: 'С', metal: 'М', paper: 'Б' }[type];
  return L.divIcon({
    className: '',
    html: `<div style="
      display:flex;align-items:center;justify-content:center;
      width:30px;height:30px;border-radius:9999px 9999px 9999px 2px;
      background:${color};color:#fff;transform:rotate(-45deg);
      border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);">
      <span style="transform:rotate(45deg);font:700 11px Manrope,sans-serif;">${letter}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 28],
  });
}

export default function MapView({
  mode,
  factories,
  selectedId,
  onSelect,
  investments,
  visibleTypes,
  points,
  onPointSelect,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const factoryLayersRef = useRef<Record<string, { circle: L.Circle; marker: L.Marker }>>({});
  const pointLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onPointSelectRef = useRef(onPointSelect);
  onPointSelectRef.current = onPointSelect;

  // Карта создаётся один раз
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: CITY_CENTER,
      zoom: 11,
      scrollWheelZoom: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    factories.forEach((f) => {
      const circle = L.circle(f.coords, { radius: 1 }).addTo(map).on('click', () => onSelectRef.current(f.id));
      const marker = L.marker(f.coords).addTo(map);
      factoryLayersRef.current[f.id] = { circle, marker };
    });

    pointLayerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      factoryLayersRef.current = {};
      pointLayerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Заводы: обновление кругов и маркеров
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    factories.forEach((f) => {
      const layers = factoryLayersRef.current[f.id];
      if (!layers) return;

      const investment = investmentById(investments, f.id);
      const metrics = computeMetrics(f, investment);
      const color = zoneColor(metrics.emissionReduction);
      const active = mode === 'pollution' && f.id === selectedId;

      layers.circle
        .setRadius(pollutionRadius(f, metrics) * 1000)
        .setStyle({
          color,
          fillColor: color,
          fillOpacity: active ? 0.28 : mode === 'collection' ? 0.05 : 0.16,
          weight: active ? 2 : 1,
        });

      layers.marker.setIcon(factoryIcon(f.short, active));
      layers.marker.bindPopup(`<b>${f.name}</b><br/>${f.description}`);
      layers.marker.on('click', () => onSelectRef.current(f.id));
      const factoryLayer = layers.marker as L.Marker & { _leaflet_icon?: string };
      factoryLayer.setOpacity(mode === 'collection' ? 0.45 : 1);
      layers.circle.setStyle({ opacity: mode === 'collection' ? 0.35 : 1 });
    });
  }, [factories, selectedId, investments, mode]);

  // Пункты сбора отходов
  useEffect(() => {
    const group = pointLayerGroupRef.current;
    if (!group) return;

    group.clearLayers();
    if (mode !== 'collection') return;

    points
      .filter((p) => visibleTypes.has(p.type))
      .forEach((p) => {
        const marker = L.marker(p.coords, { icon: pointIcon(p.type) }).addTo(group);
        marker.bindPopup(
          `<b>${p.name}</b><br/>${p.address}<br/><small>Принимают: ${p.accepts}</small>`,
        );
        marker.on('click', () => onPointSelectRef.current?.(p));
      });
  }, [mode, points, visibleTypes]);

  return <div ref={containerRef} className="h-full w-full" />;
}
