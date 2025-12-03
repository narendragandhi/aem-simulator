import React from 'react';
import { SimulationState, AEMFlavorType, AEMScenarioType, AEMContentCapability, AEMFeatureType } from '../types';
import { 
  Cloud, Server, Users, Globe, Database, ArrowRight, Zap, Image, 
  Shield, FileText, Smartphone, Code, FileJson, Copy, 
  Component, Layers, Layout
} from 'lucide-react';

interface Props {
  state: SimulationState;
}

// A simple node component
const Node = ({ icon: Icon, label, type, sublabel, children }: any) => {
  const getStyles = () => {
    switch (type) {
      case 'cloud': return 'bg-blue-50 border-blue-200 text-blue-900 shadow-blue-100';
      case 'onprem': return 'bg-slate-100 border-slate-300 text-slate-800 shadow-slate-100';
      case 'edge': return 'bg-purple-50 border-purple-200 text-purple-900 shadow-purple-100';
      case 'client': return 'bg-green-50 border-green-200 text-green-900 shadow-green-100';
      case 'data': return 'bg-amber-50 border-amber-200 text-amber-900 shadow-amber-100';
      default: return 'bg-white border-gray-200 text-gray-800';
    }
  };

  return (
    <div className={`
      relative flex flex-col items-center justify-center p-3 rounded-xl border-2 shadow-sm min-w-[140px] transition-all duration-500 animate-in zoom-in-50 z-10
      ${getStyles()}
    `}>
      <Icon className="w-6 h-6 mb-1 opacity-80" />
      <span className="text-xs font-bold text-center leading-tight">{label}</span>
      {sublabel && <span className="text-[10px] opacity-70 mt-0.5 text-center">{sublabel}</span>}
      {children}
      
      {/* Connection Points */}
      <div className="absolute top-1/2 -right-1 w-2 h-2 bg-gray-300 rounded-full" />
      <div className="absolute top-1/2 -left-1 w-2 h-2 bg-gray-300 rounded-full" />
    </div>
  );
};

const Connection = ({ label, vertical = false }: {label?: string, vertical?: boolean}) => (
    <div className={`flex items-center justify-center px-2 text-gray-400 ${vertical ? 'flex-col h-16' : 'flex-row'}`}>
        {label && <span className="text-[9px] uppercase font-bold mb-1 tracking-wider text-gray-500 bg-white/50 px-1 rounded">{label}</span>}
        <ArrowRight className={`w-4 h-4 animate-pulse ${vertical ? 'rotate-90' : ''}`} />
    </div>
);

const ArchitectureTopology: React.FC<Props> = ({ state }) => {
  const isCloud = state.flavor.includes("Cloud Service");
  const isHeadless = state.scenario === AEMScenarioType.HEADLESS || state.scenario === AEMScenarioType.FULL_STACK;
  const isSPA = state.scenario === AEMScenarioType.SPA_EDITOR;
  const hasMSM = state.capabilities.includes(AEMContentCapability.MSM);
  const hasCF = state.capabilities.includes(AEMContentCapability.CONTENT_FRAGMENTS);
  const hasXF = state.capabilities.includes(AEMContentCapability.EXPERIENCE_FRAGMENTS);
  const hasEdge = state.features.includes(AEMFeatureType.EDGE_DELIVERY);

  return (
    <div className="h-full w-full overflow-auto p-10 flex flex-col items-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      
      {/* Title */}
      <div className="absolute top-6 left-6 flex flex-col pointer-events-none">
         <h2 className="text-xl font-bold text-gray-800">System Topology</h2>
         <span className="text-sm text-gray-500">Scenario: {state.scenario}</span>
      </div>

      <div className="flex flex-col gap-8 w-full max-w-5xl items-center pt-8">
        
        {/* ROW 1: INPUTS & INTEGRATIONS */}
        <div className="flex gap-16 justify-center">
            <div className="flex gap-4">
                <Node icon={Users} label="Authors" type="client" sublabel="Marketing / Dev" />
                {state.capabilities.includes(AEMContentCapability.TRANSLATION) && (
                    <Node icon={Globe} label="Translation" type="client" sublabel="LSP Connector" />
                )}
            </div>
        </div>
        
        <div className="h-8 border-l-2 border-dashed border-gray-300"></div>

        {/* ROW 2: AEM CORE PROCESSING */}
        <div className="flex gap-4 items-stretch w-full justify-center">
            
            {/* AUTHOR TIER */}
            <div className="p-6 border-2 border-dashed border-blue-200 rounded-3xl bg-blue-50/30 relative flex flex-col gap-4 items-center min-w-[300px]">
                 <div className="absolute -top-3 left-6 bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide">
                    Author Tier
                 </div>

                 <Node 
                    icon={isCloud ? Cloud : Server} 
                    label="AEM Author" 
                    type={isCloud ? 'cloud' : 'onprem'} 
                    sublabel={isCloud ? 'Auto-scaling' : 'Cluster'}
                 >
                    {/* Visualizing Internal Data Structures */}
                    <div className="mt-3 flex flex-wrap gap-1 justify-center max-w-[120px]">
                        {hasMSM && (
                            <div className="px-1.5 py-0.5 bg-yellow-100 text-yellow-800 rounded text-[9px] flex items-center gap-1 border border-yellow-200 w-full justify-center" title="Blueprint & Live Copies">
                                <Copy className="w-2.5 h-2.5" /> MSM Structure
                            </div>
                        )}
                        {hasCF && (
                             <div className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px] flex items-center gap-1 border border-gray-200" title="Structured Content">
                                <FileJson className="w-2.5 h-2.5" /> Fragments
                            </div>
                        )}
                        {hasXF && (
                             <div className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px] flex items-center gap-1 border border-gray-200" title="Layout Snippets">
                                <Component className="w-2.5 h-2.5" /> XF
                            </div>
                        )}
                         {!hasCF && !isHeadless && (
                             <div className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px] flex items-center gap-1 border border-gray-200">
                                <Layout className="w-2.5 h-2.5" /> Pages
                            </div>
                        )}
                    </div>
                 </Node>
            </div>

            <Connection label="Replication" />

            {/* PUBLISH TIER */}
            <div className="p-6 border-2 border-dashed border-green-200 rounded-3xl bg-green-50/30 relative flex flex-col gap-4 items-center min-w-[300px]">
                 <div className="absolute -top-3 left-6 bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide">
                    Publish Tier
                 </div>

                 <Node 
                    icon={isCloud ? Cloud : Server} 
                    label="AEM Publish" 
                    type={isCloud ? 'cloud' : 'onprem'} 
                    sublabel={isCloud ? 'Farm / Service' : 'Farm'}
                 >
                    {/* Publish Capabilities */}
                    <div className="mt-3 flex flex-wrap gap-1 justify-center max-w-[120px]">
                        {state.capabilities.includes(AEMContentCapability.GRAPHQL_API) && (
                            <div className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-[9px] flex items-center gap-1 border border-purple-200 w-full justify-center">
                                <Database className="w-2.5 h-2.5" /> GraphQL API
                            </div>
                        )}
                        {isSPA && (
                            <div className="px-1.5 py-0.5 bg-indigo-100 text-indigo-800 rounded text-[9px] flex items-center gap-1 border border-indigo-200 w-full justify-center">
                                <Code className="w-2.5 h-2.5" /> Model JSON
                            </div>
                        )}
                    </div>
                 </Node>
            </div>
        </div>

        <div className="h-8 border-l-2 border-dashed border-gray-300"></div>

        {/* ROW 3: DELIVERY & CACHING */}
        <div className="flex gap-4 items-center">
             {!hasEdge && (
                <>
                    <Node icon={Shield} label="Dispatcher" type="onprem" sublabel="Security / Caching" />
                    <Connection />
                    <Node icon={Globe} label="CDN" type="edge" sublabel="Fastly / Cloudfront" />
                </>
             )}
             
             {hasEdge && (
                <div className="p-4 border-2 border-purple-200 bg-purple-50/20 rounded-xl flex items-center gap-4">
                    <Node icon={Zap} label="Edge Delivery" type="edge" sublabel="Franklin Service" />
                    <Connection />
                    <Node icon={Globe} label="Edge CDN" type="edge" sublabel="Global Cache" />
                </div>
             )}
        </div>

        <div className="h-8 border-l-2 border-dashed border-gray-300"></div>

        {/* ROW 4: CONSUMPTION / HEADS */}
        <div className="flex gap-16 justify-center">
            
            {/* Traditional Head */}
            {(state.scenario === AEMScenarioType.TRADITIONAL_SITES || state.scenario === AEMScenarioType.FULL_STACK) && (
                 <Node icon={Layout} label="Website" type="client" sublabel="Browser (HTML)" />
            )}

            {/* SPA Head */}
            {(isSPA || state.scenario === AEMScenarioType.FULL_STACK) && (
                 <Node icon={Code} label="SPA" type="client" sublabel="React / Angular" />
            )}

            {/* Headless Consumers */}
            {(isHeadless) && (
                <>
                    <Node icon={Smartphone} label="Mobile App" type="client" sublabel="iOS / Android" />
                    <Node icon={Zap} label="Smart Device" type="client" sublabel="IoT / Watch" />
                </>
            )}
        </div>

      </div>
      
    </div>
  );
};

export default ArchitectureTopology;