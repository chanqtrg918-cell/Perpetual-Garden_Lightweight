import React from 'react';
import { LogEntry } from '../types';
import { Scroll, Terminal, Sparkles, Sprout, Sun, CloudRain, Coffee } from 'lucide-react';

interface ActionLogProps {
  logs: LogEntry[];
  onClearLogs: () => void;
}

export const ActionLog: React.FC<ActionLogProps> = ({ logs, onClearLogs }) => {
  const getLogIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'plant':
        return <Sprout className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      case 'sunshine':
        return <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
      case 'rain':
        return <CloudRain className="w-3.5 h-3.5 text-sky-400 shrink-0" />;
      case 'harvest':
        return <Sparkles className="w-3.5 h-3.5 text-teal-300 shrink-0" />;
      case 'rest':
        return <Coffee className="w-3.5 h-3.5 text-amber-300 shrink-0" />;
      default:
        return <Terminal className="w-3.5 h-3.5 text-stone-400 shrink-0" />;
    }
  };

  return (
    <div className="w-full bg-stone-900/90 border border-stone-800 rounded-2xl p-4 shadow-xl flex flex-col h-56">
      <div className="flex items-center justify-between border-b border-stone-800 pb-2.5 mb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
          <Scroll className="w-3.5 h-3.5 text-emerald-400" /> Zen Journal Logs
        </h3>
        {logs.length > 0 && (
          <button
            onClick={onClearLogs}
            className="text-[11px] font-mono text-stone-500 hover:text-stone-300 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 text-xs font-mono">
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-stone-600 text-[11px] italic">
            No events recorded yet. Interact with the garden matrix.
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-2 p-1.5 rounded bg-stone-950/40 border border-stone-800/40 text-stone-300"
            >
              <span className="text-[10px] text-stone-500 shrink-0 pt-0.5">{log.timestamp}</span>
              {getLogIcon(log.type)}
              <span className="flex-1 leading-snug">{log.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
