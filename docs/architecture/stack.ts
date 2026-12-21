/**
 * Open Minyo shared domain contracts.
 * Reference types only; app implementation belongs in owning repositories.
 * Related: Issues #71, #82, #83-B and #85.
 */
export type Brand<T, Name extends string> = T & { readonly __brand: Name };
export type SongId = Brand<string, "SongId">;
export type SpotId = Brand<string, "SpotId">;
export type MunicipalityCode = Brand<string, "MunicipalityCode">;
export type OrganizationId = Brand<string, "OrganizationId">;
export type EventId = Brand<string, "EventId">;
export type SourceId = Brand<string, "SourceId">;

export type KnowledgeKind =
  | "verified_fact" | "oral_tradition" | "testimony"
  | "hypothesis" | "creative_interpretation";
export type Confidence = "high" | "medium" | "low" | "unassessed";
export type PublicationScope = "public" | "limited" | "private";

export interface GeoReference {
  geometryType: "Point" | "LineString" | "Polygon" | "MultiPoint";
  coordinates: number[] | number[][] | number[][][];
  crs: "EPSG:4326";
  precision: "exact" | "approximate" | "area_only" | "historical_estimate";
  validTime?: { from?: string; to?: string };
}
export interface Evidence {
  sourceId: SourceId;
  kind: KnowledgeKind;
  confidence: Confidence;
  checkedAt?: string;
  note?: string;
}
export interface SourceRecord {
  id: SourceId;
  title: string;
  uri?: string;
  publisher?: string;
  license?: string;
  rightsNote?: string;
  checkedAt?: string;
}
export interface CulturalSpot {
  id: SpotId;
  name: string;
  municipalityCode?: MunicipalityCode;
  geo?: GeoReference;
  description?: string;
  publicationScope: PublicationScope;
  evidence: Evidence[];
  canonicalUri?: string;
}
export interface CulturalSong {
  id: SongId;
  title: string;
  alternateNames?: string[];
  municipalityCodes?: MunicipalityCode[];
  spotIds?: SpotId[];
  sourceIds: SourceId[];
  publicationScope: PublicationScope;
}
export type CollectionAction = "listen" | "learn" | "research" | "visit" | "dance" | "connect";
export interface CollectionEvent {
  id: EventId;
  action: CollectionAction;
  targetType: "song" | "spot" | "event" | "organization";
  targetId: string;
  occurredAt: string;
  publicationScope: "private" | "shared";
}
export type CulturalLayerKind =
  | "song" | "dance" | "festival" | "historic_route"
  | "historic_place" | "oral_history" | "research";
export interface GeoXRLayer {
  id: string;
  kind: CulturalLayerKind;
  title: string;
  geometry: GeoReference;
  periodLabel?: string;
  evidence: Evidence[];
  sourceIds: SourceId[];
  publicationScope: PublicationScope;
  knowledgeKind: KnowledgeKind;
  xrDisplayAllowed: boolean;
}
export interface ExperienceCapabilities {
  gps: boolean;
  camera: boolean;
  webxrImmersiveAr: boolean;
  audio: boolean;
  reducedMotion: boolean;
}
export type ExperienceMode = "guide" | "game" | "xr";
export interface ExperienceFallback {
  map: boolean;
  text: boolean;
  audio: boolean;
  noGps: boolean;
}
