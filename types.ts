export enum AEMFlavorType {
  AEM_65_ON_PREM = 'AEM 6.5 (On-Premise)',
  AEM_65_AMS = 'AEM 6.5 (Adobe Managed Services)',
  AEM_CS = 'AEM as a Cloud Service',
  AEM_CS_SANDBOX = 'AEM as a Cloud Service (Sandbox)'
}

export enum AEMScenarioType {
  TRADITIONAL_SITES = 'Traditional Sites (HTML)',
  HEADLESS = 'Headless (GraphQL/JSON)',
  SPA_EDITOR = 'SPA Editor (Hybrid)',
  FULL_STACK = 'Omnichannel (Hybrid)'
}

export enum AEMModuleType {
  SITES = 'Sites',
  ASSETS = 'Assets',
  FORMS = 'Forms',
  GUIDES = 'Guides',
  COMMERCE = 'Commerce',
  SCREENS = 'Screens',
  LEARNING_MANAGER = 'Learning Manager'
}

export enum AEMContentCapability {
  MSM = 'Multi Site Manager (MSM)',
  TRANSLATION = 'Translation Projects',
  CONTENT_FRAGMENTS = 'Content Fragments',
  EXPERIENCE_FRAGMENTS = 'Experience Fragments',
  SPA_EDITOR_SDK = 'SPA Editor SDK',
  GRAPHQL_API = 'GraphQL Persisted Queries',
  LAUNCHES = 'Launches & Workflows'
}

export enum AEMFeatureType {
  EDGE_DELIVERY = 'Edge Delivery Services',
  ASSET_COMPUTE = 'Asset Compute Service',
  ADVANCED_NETWORKING = 'Advanced Networking',
  DYNAMIC_MEDIA = 'Dynamic Media',
  WORKFRONT_INTEGRATION = 'Workfront Integration'
}

export interface SimulationState {
  flavor: AEMFlavorType;
  scenario: AEMScenarioType;
  modules: AEMModuleType[];
  capabilities: AEMContentCapability[];
  features: AEMFeatureType[];
}

export interface AnalysisResult {
  architectureScore: number;
  scalability: number;
  complexity: number;
  modernity: number;
  summary: string;
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}