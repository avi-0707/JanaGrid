/**
 * Shared Type Definitions for JanaGrid Platform
 */

export interface SystemStatusResponse {
  status: string;
  timestamp?: string;
  version?: string;
  environment?: string;
}

export interface CitizenRequest {
  id: string;
  timestamp: string;
  language: string;
  category: InfrastructureCategory;
  description: string;
  location: GeographicLocation;
  region: string;
  source: RequestSourceChannel;
  urgencyScore: number;
}

export type InfrastructureCategory =
  | 'Water'
  | 'Roads'
  | 'Electricity'
  | 'Healthcare'
  | 'Education'
  | 'Sanitation'
  | 'Public Transport'
  | 'Housing'
  | 'Internet'
  | 'Agriculture'
  | 'Other';

export type RequestSourceChannel = 'Voice' | 'Text' | 'WhatsApp' | 'WebPortal';

export interface GeographicLocation {
  latitude: number;
  longitude: number;
  addressName?: string;
  countryCode: string;
}

export interface Region {
  id: string;
  name: string;
  country: string;
  population: number;
}

export interface DemandCluster {
  id: string;
  category: InfrastructureCategory;
  regionId: string;
  requestCount: number;
  centroid: GeographicLocation;
}

export interface PriorityScore {
  clusterId: string;
  score: number;
  factors: {
    affectedPopulation: number;
    urgency: number;
    infrastructureDeficit: number;
    citizenDemand: number;
  };
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  category: InfrastructureCategory;
  region: string;
  priorityScore: number;
  reasoningText: string;
  estimatedBeneficiaries: number;
}
