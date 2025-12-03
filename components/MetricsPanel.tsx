import React, { useState } from 'react';
import { AnalysisResult, ChatMessage, SimulationState } from '../types';
import { Bot, Send, BarChart2, Zap, AlertTriangle, Layers, Info } from 'lucide-react';
import { chatWithArchitect } from '../services/gemini';

interface Props {
  analysis: AnalysisResult | null;
  loading: boolean;
  state: SimulationState;
}

const MetricsPanel: React.FC<Props> = ({ analysis, loading, state }) => {
  const [activeTab, setActiveTab] = useState<'metrics' | 'chat'>('metrics');
  
  // Chat State localized here for the panel
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'I am tracking your architecture changes. Ask me about performance or costs.', timestamp: new Date() }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isChatting, setIsChatting] = useState(false);

  const handleSendMessage = async () => {
      if (!inputMessage.trim()) return;
      
      const userMsg: ChatMessage = {
          id: Date.now().toString(),
          role: 'user',
          text: inputMessage,
          timestamp: new Date()
      };

      setChatHistory(prev => [...prev, userMsg]);
      setInputMessage('');
      setIsChatting(true);

      const geminiHistory = chatHistory.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
      }));

      try {
        const responseText = await chatWithArchitect(geminiHistory, userMsg.text, state);
        const modelMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: responseText,
            timestamp: new Date()
        };
        setChatHistory(prev => [...prev, modelMsg]);
      } catch (e) {
          console.error(e);
      } finally {
          setIsChatting(false);
      }
  };

  const ProgressBar = ({ label, value, color }: {label: string, value: number, color: string}) => (
      <div className="mb-4">
          <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
              <span>{label}</span>
              <span>{value}%</span>
          </div>
          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${color}`} 
                style={{ width: `${value}%` }}
              ></div>
          </div>
      </div>
  );

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 shadow-xl z-20 w-80 shrink-0">
        
        {/* Tab Switcher */}
        <div className="flex border-b border-gray-200">
            <button 
                onClick={() => setActiveTab('metrics')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'metrics' ? 'text-adobe-blue border-b-2 border-adobe-blue' : 'text-gray-500 hover:text-gray-800'}`}
            >
                <BarChart2 className="w-4 h-4" /> Analysis
            </button>
            <button 
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'text-adobe-blue border-b-2 border-adobe-blue' : 'text-gray-500 hover:text-gray-800'}`}
            >
                <Bot className="w-4 h-4" /> Assistant
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
            {activeTab === 'metrics' && (
                <>
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-40 gap-3 text-gray-400">
                             <div className="w-6 h-6 border-2 border-adobe-blue border-t-transparent rounded-full animate-spin"></div>
                             <span className="text-xs">Analyzing topology...</span>
                        </div>
                    ) : analysis ? (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                            {/* Overall Score */}
                            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 text-white shadow-lg">
                                <div className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1">Stack Score</div>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-bold">{analysis.architectureScore}</span>
                                    <span className="text-sm text-gray-400 mb-1">/ 100</span>
                                </div>
                                <div className="mt-3 text-xs text-gray-300 leading-snug opacity-80 border-t border-gray-700 pt-3">
                                    {analysis.summary.slice(0, 100)}...
                                </div>
                            </div>

                            {/* Metrics */}
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Key Indicators</h4>
                                <ProgressBar label="Scalability" value={analysis.scalability} color="bg-blue-500" />
                                <ProgressBar label="Complexity" value={analysis.complexity} color="bg-orange-500" />
                                <ProgressBar label="Modernity" value={analysis.modernity} color="bg-green-500" />
                            </div>

                            {/* Recommendations */}
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Recommendations</h4>
                                <ul className="space-y-2">
                                    {analysis.recommendations.slice(0, 3).map((rec, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-gray-600 bg-gray-50 p-2 rounded border border-gray-100">
                                            <Info className="w-4 h-4 text-adobe-blue shrink-0" />
                                            {rec}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-gray-400 text-sm mt-10">Configure your stack to see metrics.</div>
                    )}
                </>
            )}

            {activeTab === 'chat' && (
                <div className="flex flex-col h-full">
                    <div className="flex-1 space-y-3 pb-4">
                        {chatHistory.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`
                                    max-w-[90%] rounded-xl px-3 py-2 text-xs leading-relaxed
                                    ${msg.role === 'user' 
                                        ? 'bg-adobe-blue text-white rounded-br-none' 
                                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                                    }
                                `}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isChatting && <div className="text-xs text-gray-400 animate-pulse">Architect is typing...</div>}
                    </div>
                </div>
            )}
        </div>

        {/* Footer Chat Input (Only visible on chat tab) */}
        {activeTab === 'chat' && (
            <div className="p-3 border-t border-gray-200 bg-gray-50">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a question..."
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-adobe-blue"
                    />
                    <button 
                        onClick={handleSendMessage}
                        disabled={isChatting || !inputMessage.trim()}
                        className="bg-adobe-blue text-white p-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default MetricsPanel;