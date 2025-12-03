import React from 'react';
import { AEMFlavorType, AEMModuleType, AEMFeatureType, AEMScenarioType, AEMContentCapability } from './types';
import { 
  Server, 
  Cloud, 
  Layers, 
  FileText, 
  Image, 
  Layout, 
  ShoppingCart, 
  Zap, 
  Globe, 
  Share2,
  Database,
  Users,
  Box,
  Shield,
  Smartphone,
  Workflow,
  Book,
  Code,
  Copy,
  Languages,
  FileJson,
  Component,
  Cpu
} from 'lucide-react';

export const FLAVOR_DETAILS = {
  [AEMFlavorType.AEM_65_ON_PREM]: {
    description: "Traditional deployment. Full infrastructure control.",
    icon: <Server className="w-5 h-5" />,
    color: "bg-slate-600"
  },
  [AEMFlavorType.AEM_65_AMS]: {
    description: "Managed Services. Adobe infrastructure.",
    icon: <Layers className="w-5 h-5" />,
    color: "bg-blue-600"
  },
  [AEMFlavorType.AEM_CS]: {
    description: "Cloud-native PAAS. Auto-scaling.",
    icon: <Cloud className="w-5 h-5" />,
    color: "bg-adobe-blue"
  },
  [AEMFlavorType.AEM_CS_SANDBOX]: {
    description: "Transient environment for POCs.",
    icon: <Cloud className="w-5 h-5 opacity-50" />,
    color: "bg-cyan-500"
  }
};

export const SCENARIO_DETAILS = {
  [AEMScenarioType.TRADITIONAL_SITES]: {
    description: "Server-side rendered HTML via HTL. Standard AEM Sites implementation.",
    icon: <Layout className="w-4 h-4" />
  },
  [AEMScenarioType.HEADLESS]: {
    description: "Content delivered as JSON via GraphQL to external apps.",
    icon: <FileJson className="w-4 h-4" />
  },
  [AEMScenarioType.SPA_EDITOR]: {
    description: "In-context editing for React/Angular SPAs.",
    icon: <Code className="w-4 h-4" />
  },
  [AEMScenarioType.FULL_STACK]: {
    description: "Hybrid approach using both Headless and Headful patterns.",
    icon: <Cpu className="w-4 h-4" />
  }
};

export const MODULE_ICONS: Record<AEMModuleType, React.ReactNode> = {
  [AEMModuleType.SITES]: <Layout className="w-4 h-4" />,
  [AEMModuleType.ASSETS]: <Image className="w-4 h-4" />,
  [AEMModuleType.FORMS]: <FileText className="w-4 h-4" />,
  [AEMModuleType.GUIDES]: <Share2 className="w-4 h-4" />,
  [AEMModuleType.COMMERCE]: <ShoppingCart className="w-4 h-4" />,
  [AEMModuleType.SCREENS]: <Smartphone className="w-4 h-4" />,
  [AEMModuleType.LEARNING_MANAGER]: <Book className="w-4 h-4" />,
};

export const CAPABILITY_ICONS: Record<AEMContentCapability, React.ReactNode> = {
  [AEMContentCapability.MSM]: <Copy className="w-4 h-4" />,
  [AEMContentCapability.TRANSLATION]: <Languages className="w-4 h-4" />,
  [AEMContentCapability.CONTENT_FRAGMENTS]: <FileJson className="w-4 h-4" />,
  [AEMContentCapability.EXPERIENCE_FRAGMENTS]: <Component className="w-4 h-4" />,
  [AEMContentCapability.SPA_EDITOR_SDK]: <Code className="w-4 h-4" />,
  [AEMContentCapability.GRAPHQL_API]: <Database className="w-4 h-4" />,
  [AEMContentCapability.LAUNCHES]: <Workflow className="w-4 h-4" />,
};

export const FEATURE_ICONS: Record<AEMFeatureType, React.ReactNode> = {
  [AEMFeatureType.EDGE_DELIVERY]: <Zap className="w-4 h-4" />,
  [AEMFeatureType.ASSET_COMPUTE]: <Workflow className="w-4 h-4" />,
  [AEMFeatureType.ADVANCED_NETWORKING]: <Shield className="w-4 h-4" />,
  [AEMFeatureType.DYNAMIC_MEDIA]: <Image className="w-4 h-4" />,
  [AEMFeatureType.WORKFRONT_INTEGRATION]: <Users className="w-4 h-4" />,
};

// Colors for the diagram nodes
export const NODE_COLORS = {
  infrastructure: 'bg-slate-100 border-slate-300 text-slate-700',
  service: 'bg-blue-50 border-blue-200 text-blue-800',
  delivery: 'bg-green-50 border-green-200 text-green-800',
  input: 'bg-purple-50 border-purple-200 text-purple-800',
  data: 'bg-yellow-50 border-yellow-200 text-yellow-800',
};