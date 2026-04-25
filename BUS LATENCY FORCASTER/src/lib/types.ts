export type AccessType = 'Read' | 'Write';

export interface MemoryAccessLog {
  id: number;
  accessType: AccessType;
  spatialLocality: number;
  temporalLocality: number;
  actualLatency: number;
}

export interface ChartDataPoint {
  name: string;
  actual: number;
}

export interface UtilizationDataPoint {
  name:string;
  utilization: number;
}
