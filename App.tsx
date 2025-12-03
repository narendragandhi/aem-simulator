import React, { useState, useEffect, useCallback } from 'react';
import { 
  AEMFlavorType, 
  AEMModuleType, 
  AEMFeatureType, 
  AEMScenarioType,
  AEMContentCapability,
  SimulationState, 
  AnalysisResult
} from './types';
import { FLAVOR_DETAILS, MODULE_ICONS, FEATURE_ICONS, SCENARIO_DETAILS, CAPABILITY_ICONS } from './constants';
import ArchitectureTopology from './components/ArchitectureTopology';
import MetricsPanel from './components/MetricsPanel';
import { analyzeArchitecture } from './services/gemini';
import { Check, Info, Settings, Layers, Box } from 'lucide-react';

const SectionTitle = ({ children }: {children?: React.ReactNode}) => (
    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 mt-6 px-1 flex items-center gap-2">
        {children}
    </h3>
);

function App() {
  // State
  const [state, setState] = useState<SimulationState>({
    flavor: AEMFlavorType.AEM_CS,
    scenario: AEMScenarioType.TRADITIONAL_SITES,
    modules: [AEMModuleType.SITES, AEMModuleType.ASSETS],
    capabilities: [AEMContentCapability.MSM],
    features: [],
    environmentCount: 3
  });

  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Analysis Effect
  const triggerAnalysis = useCallback(async (currentState: SimulationState) => {
    setIsAnalyzing(true);
    const result = await analyzeArchitecture(currentState);
    setAnalysis(result);
    setIsAnalyzing(false);
  }, []);

  // Initial Analysis
  useEffect(() => {
    triggerAnalysis(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Handlers
  const toggleModule = (mod: AEMModuleType) => {
    const newModules = state.modules.includes(mod)
      ? state.modules.filter(m => m !== mod)
      : [...state.modules, mod];
    setState(s => { const ns = { ...s, modules: newModules }; triggerAnalysis(ns); return ns; });
  };

  const toggleFeature = (feat: AEMFeatureType) => {
    const newFeatures = state.features.includes(feat)
      ? state.features.filter(f => f !== feat)
      : [...state.features, feat];
    setState(s => { const ns = { ...s, features: newFeatures }; triggerAnalysis(ns); return ns; });
  };

  const toggleCapability = (cap: AEMContentCapability) => {
    const newCaps = state.capabilities.includes(cap)
      ? state.capabilities.filter(c => c !== cap)
      : [...state.capabilities, cap];
    setState(s => { const ns = { ...s, capabilities: newCaps }; triggerAnalysis(ns); return ns; });
  };

  const setFlavor = (flavor: AEMFlavorType) => {
    setState(s => { const ns = { ...s, flavor }; triggerAnalysis(ns); return ns; });
  };

  const setScenario = (scenario: AEMScenarioType) => {
     // Preset capabilities based on scenario
     let newCaps: AEMContentCapability[] = [];
     if (scenario === AEMScenarioType.HEADLESS) {
         newCaps = [AEMContentCapability.CONTENT_FRAGMENTS, AEMContentCapability.GRAPHQL_API];
     } else if (scenario === AEMScenarioType.TRADITIONAL_SITES) {
         newCaps = [AEMContentCapability.MSM];
     } else if (scenario === AEMScenarioType.SPA_EDITOR) {
         newCaps = [AEMContentCapability.SPA_EDITOR_SDK, AEMContentCapability.GRAPHQL_API];
     } else {
         newCaps = [AEMContentCapability.MSM, AEMContentCapability.CONTENT_FRAGMENTS, AEMContentCapability.GRAPHQL_API];
     }
     
     setState(s => { 
         const ns = { ...s, scenario, capabilities: newCaps }; 
         triggerAnalysis(ns); 
         return ns; 
     });
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* COLUMN 1: CONFIGURATION */}
      <div className="w-96 flex flex-col bg-white border-r border-gray-200 shadow-xl z-30 overflow-hidden shrink-0">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-adobe-red rounded flex items-center justify-center text-white font-bold text-lg">A</div>
          <div>
              <h1 className="font-bold text-gray-800 text-base leading-none">AEM Simulator</h1>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider">Architecture Lab</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-gray-200">
          
          <SectionTitle><Layers className="w-3 h-3" /> Implementation Pattern</SectionTitle>
          <div className="space-y-2 mb-6">
            <select 
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-adobe-blue/20"
                value={state.scenario}
                onChange={(e) => setScenario(e.target.value as AEMScenarioType)}
            >
                {Object.values(AEMScenarioType).map(s => (
                    <option key={s} value={s}>{s}</option>
                ))}
            </select>
            <div className="text-[11px] text-gray-500 bg-gray-50 p-2 rounded border border-gray-100">
                {SCENARIO_DETAILS[state.scenario].description}
            </div>
          </div>

          <SectionTitle><Box className="w-3 h-3" /> Core Infrastructure</SectionTitle>
          <div className="space-y-2 mb-6">
            {Object.values(AEMFlavorType).map((flavor) => (
              <div 
                key={flavor}
                onClick={() => setFlavor(flavor)}
                className={`
                  relative p-3 rounded-lg border-2 transition-all cursor-pointer group
                  ${state.flavor === flavor 
                    ? 'border-adobe-blue bg-blue-50/50' 
                    : 'border-gray-100 hover:border-gray-300 bg-white'
                  }
                `}
              >
                <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-1 rounded-md text-white scale-90 ${FLAVOR_DETAILS[flavor].color}`}>
                        {FLAVOR_DETAILS[flavor].icon}
                    </div>
                    <div>
                        <div className="font-bold text-xs text-gray-900 leading-tight mb-1">{flavor}</div>
                        <p className="text-[10px] text-gray-500 leading-snug">
                            {FLAVOR_DETAILS[flavor].description}
                        </p>
                    </div>
                </div>
                {state.flavor === flavor && (
                    <div className="absolute top-2 right-2 text-adobe-blue">
                        <Check className="w-3 h-3" />
                    </div>
                )}
              </div>
            ))}
          </div>
          
          <SectionTitle><Settings className="w-3 h-3" /> Content Capabilities</SectionTitle>
          <div className="grid grid-cols-1 gap-1 mb-6">
             {Object.values(AEMContentCapability).map((cap) => (
                <label key={cap} className="flex items-center gap-3 p-1.5 rounded hover:bg-gray-50 cursor-pointer">
                    <div className={`
                        w-4 h-4 rounded border flex items-center justify-center transition-colors
                        ${state.capabilities.includes(cap) ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-gray-300 bg-white'}
                    `}>
                        {state.capabilities.includes(cap) && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={state.capabilities.includes(cap)}
                        onChange={() => toggleCapability(cap)}
                    />
                    <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                        {CAPABILITY_ICONS[cap]}
                        {cap}
                    </div>
                </label>
             ))}
          </div>

          <SectionTitle>Modules</SectionTitle>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {Object.values(AEMModuleType).map((mod) => (
               <button
                 key={mod}
                 onClick={() => toggleModule(mod)}
                 className={`
                    flex items-center justify-start px-2 py-2 rounded border text-[11px] transition-all
                    ${state.modules.includes(mod)
                        ? 'bg-gray-800 text-white border-gray-800 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }
                 `}
               >
                 <div className="flex items-center gap-2">
                    {MODULE_ICONS[mod]}
                    <span className="font-medium truncate">{mod}</span>
                 </div>
               </button>
            ))}
          </div>

          <SectionTitle>Infrastructure Features</SectionTitle>
          <div className="space-y-1">
            {Object.values(AEMFeatureType).map((feat) => (
                <label key={feat} className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer select-none">
                    <div className={`
                        w-4 h-4 rounded border flex items-center justify-center transition-colors
                        ${state.features.includes(feat) ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 bg-white'}
                    `}>
                        {state.features.includes(feat) && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={state.features.includes(feat)}
                        onChange={() => toggleFeature(feat)}
                    />
                    <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                        {FEATURE_ICONS[feat]}
                        {feat}
                    </div>
                </label>
            ))}
          </div>
        </div>
      </div>

      {/* COLUMN 2: TOPOLOGY VISUALIZATION */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-gray-100">
         <ArchitectureTopology state={state} />
      </div>

      {/* COLUMN 3: METRICS & ASSISTANT */}
      <MetricsPanel analysis={analysis} loading={isAnalyzing} state={state} />

    </div>
  );
}

export default App;