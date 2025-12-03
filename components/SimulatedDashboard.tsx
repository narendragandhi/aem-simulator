import React from 'react';
import { SimulationState, AEMFlavorType, AEMModuleType } from '../types';
import { FLAVOR_DETAILS } from '../constants';
import { Compass, Search, Bell, HelpCircle, User, Layout, Image, Cloud, FileText, Book, ShoppingBag, Folder, Wrench } from 'lucide-react';

interface Props {
  state: SimulationState;
}

const SimulatedDashboard: React.FC<Props> = ({ state }) => {
  const isCloud = state.flavor.includes("Cloud Service");

  // Determine which cards to show based on modules
  const cards = [
    // Standard AEM cards
    { title: 'Projects', subtitle: 'Manage projects', icon: 'Folder' },
    // Dynamic cards based on modules
    ...(state.modules.includes(AEMModuleType.SITES) ? [{ title: 'Sites', subtitle: 'Websites & pages', icon: 'Globe' }] : []),
    ...(state.modules.includes(AEMModuleType.ASSETS) ? [{ title: 'Assets', subtitle: 'Images, videos, documents', icon: 'Image' }] : []),
    ...(state.modules.includes(AEMModuleType.FORMS) ? [{ title: 'Forms', subtitle: 'Adaptive forms & docs', icon: 'FileText' }] : []),
    ...(state.modules.includes(AEMModuleType.GUIDES) ? [{ title: 'Guides', subtitle: 'DITA Documentation', icon: 'Book' }] : []),
    ...(state.modules.includes(AEMModuleType.COMMERCE) ? [{ title: 'Commerce', subtitle: 'Products & catalogs', icon: 'ShoppingBag' }] : []),
    { title: 'Tools', subtitle: 'System config', icon: 'Wrench' },
  ];

  if (state.flavor === AEMFlavorType.AEM_CS) {
     cards.push({ title: 'Cloud Manager', subtitle: 'Pipelines & Environments', icon: 'Cloud' });
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F5F5] overflow-hidden rounded-lg shadow-inner border border-gray-200">
      {/* Mock Global Nav */}
      <header className="h-12 bg-[#2C2C2C] text-white flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center space-x-4">
            <div className="font-bold text-lg tracking-tight flex items-center gap-2">
               <span className="text-adobe-red font-extrabold text-xl">Adobe</span> 
               <span className="opacity-80">Experience Manager</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-gray-600 text-xs font-mono text-gray-200">
                {isCloud ? 'aaS' : 'Classic'}
            </span>
        </div>
        <div className="flex items-center space-x-4 text-gray-400">
            <Search className="w-5 h-5 hover:text-white cursor-pointer" />
            <HelpCircle className="w-5 h-5 hover:text-white cursor-pointer" />
            <Bell className="w-5 h-5 hover:text-white cursor-pointer" />
            <div className="w-8 h-8 rounded-full bg-adobe-blue flex items-center justify-center text-white font-bold cursor-pointer hover:bg-blue-500">
                <User className="w-5 h-5" />
            </div>
        </div>
      </header>

      {/* Mock Navigation Rail (Simplified) */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-16 bg-[#363636] flex flex-col items-center py-4 space-y-6 text-gray-400 shrink-0">
            <Compass className="w-6 h-6 text-white cursor-pointer" />
            <div className="w-8 h-px bg-gray-600"></div>
            {/* Mock rail items */}
            {cards.slice(0, 4).map((c, i) => (
                <div key={i} className="w-8 h-8 rounded hover:bg-gray-700 flex items-center justify-center cursor-pointer">
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                </div>
            ))}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-y-auto">
            <h1 className="text-3xl font-light text-gray-800 mb-8">Navigation</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cards.map((card, idx) => (
                    <div key={idx} className="bg-white group p-0 rounded shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 overflow-hidden h-40 flex flex-col">
                        <div className="flex-1 p-6 flex flex-col justify-center items-center group-hover:bg-gray-50 transition-colors">
                            {/* Simple Icon placeholder */}
                            <div className="mb-3 text-gray-600">
                                {card.icon === 'Globe' && <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><Layout className="w-6 h-6" /></div>} 
                                {card.icon === 'Image' && <div className="p-3 bg-purple-100 text-purple-600 rounded-full"><Image className="w-6 h-6" /></div>}
                                {card.icon === 'Cloud' && <div className="p-3 bg-sky-100 text-sky-600 rounded-full"><Cloud className="w-6 h-6" /></div>}
                                {card.icon === 'FileText' && <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full"><FileText className="w-6 h-6" /></div>}
                                {card.icon === 'Book' && <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full"><Book className="w-6 h-6" /></div>}
                                {card.icon === 'ShoppingBag' && <div className="p-3 bg-green-100 text-green-600 rounded-full"><ShoppingBag className="w-6 h-6" /></div>}
                                {card.icon === 'Folder' && <div className="p-3 bg-gray-100 text-gray-600 rounded-full"><Folder className="w-6 h-6" /></div>}
                                {card.icon === 'Wrench' && <div className="p-3 bg-gray-100 text-gray-600 rounded-full"><Wrench className="w-6 h-6" /></div>}
                                
                                {['Globe','Image','Cloud', 'FileText', 'Book', 'ShoppingBag', 'Folder', 'Wrench'].indexOf(card.icon) === -1 && 
                                    <div className="p-3 bg-gray-100 text-gray-600 rounded-full"><Compass className="w-6 h-6" /></div>
                                }
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800">{card.title}</h3>
                        </div>
                        <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 text-xs text-center text-gray-500 truncate">
                            {card.subtitle}
                        </div>
                    </div>
                ))}
            </div>

            {state.features.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-xl font-light text-gray-800 mb-4">Active Feature Flags & Add-ons</h2>
                    <div className="flex flex-wrap gap-2">
                        {state.features.map(f => (
                            <span key={f} className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm border border-green-200 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default SimulatedDashboard;