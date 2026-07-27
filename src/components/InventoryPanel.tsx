import React from 'react';
import { Inventory, ActionTool } from '../types';
import { Sprout, Sun, CloudRain, Sparkles, Coffee, Volume2, VolumeX, RotateCcw } from 'lucide-react';

interface InventoryPanelProps {
  inventory: Inventory;
  selectedTool: ActionTool;
  onSelectTool: (tool: ActionTool) => void;
  onHarvest: () => void;
  onRest: () => void;
  onReset: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  readyHarvestCount: number;
}

export const InventoryPanel: React.FC<InventoryPanelProps> = ({
  inventory,
  selectedTool,
  onSelectTool,
  onHarvest,
  onRest,
  onReset,
  isMuted,
  onToggleMute,
  readyHarvestCount,
}) => {
  return (
    <div className="w-full max-w-xl bg-stone-900/90 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
      {/* Panel Top Header */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-3">
        <div>
          <h2 className="text-sm font-semibold tracking-wider uppercase text-stone-300 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-emerald-400" /> Resource Inventory
          </h2>
          <p className="text-xs text-stone-400 mt-0.5">Select a resource, then click a tile on the 4x4 grid matrix.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="toggle-audio-btn"
            onClick={onToggleMute}
            className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors border border-stone-700/50"
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-stone-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
          
          <button
            id="reset-garden-btn"
            onClick={onReset}
            className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-rose-300 transition-colors border border-stone-700/50"
            title="Reset Board Matrix"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Primary Tool Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {/* 1. Fern Seed */}
        <button
          id="tool-plant-btn"
          onClick={() => onSelectTool(selectedTool === 'plant' ? null : 'plant')}
          className={`
            relative flex flex-col p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer
            ${
              selectedTool === 'plant'
                ? 'bg-emerald-950/60 border-emerald-500/80 ring-1 ring-emerald-500/40 text-emerald-100'
                : 'bg-stone-800/60 border-stone-700/80 hover:bg-stone-800 hover:border-stone-600 text-stone-200'
            }
          `}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm flex items-center gap-1.5">
              <Sprout className="w-4 h-4 text-emerald-400" /> Fern Seed
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold ${
                inventory.fern > 0 ? 'bg-emerald-900/80 text-emerald-300' : 'bg-stone-700 text-stone-400'
              }`}
            >
              x{inventory.fern}
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">
            Plants a new Fern ('F') on an empty tile (value starts at 1).
          </p>
        </button>

        {/* 2. Sunshine */}
        <button
          id="tool-sunshine-btn"
          onClick={() => onSelectTool(selectedTool === 'sunshine' ? null : 'sunshine')}
          className={`
            relative flex flex-col p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer
            ${
              selectedTool === 'sunshine'
                ? 'bg-amber-950/60 border-amber-500/80 ring-1 ring-amber-500/40 text-amber-100'
                : 'bg-stone-800/60 border-stone-700/80 hover:bg-stone-800 hover:border-stone-600 text-stone-200'
            }
          `}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-400" /> Sunshine
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold ${
                inventory.sunshine > 0 ? 'bg-amber-900/80 text-amber-300' : 'bg-stone-700 text-stone-400'
              }`}
            >
              x{inventory.sunshine}
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">
            Radiates outward, boosting all 4 adjacent plants by +1 value.
          </p>
        </button>

        {/* 3. Rain */}
        <button
          id="tool-rain-btn"
          onClick={() => onSelectTool(selectedTool === 'rain' ? null : 'rain')}
          className={`
            relative flex flex-col p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer
            ${
              selectedTool === 'rain'
                ? 'bg-sky-950/60 border-sky-500/80 ring-1 ring-sky-500/40 text-sky-100'
                : 'bg-stone-800/60 border-stone-700/80 hover:bg-stone-800 hover:border-stone-600 text-stone-200'
            }
          `}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm flex items-center gap-1.5">
              <CloudRain className="w-4 h-4 text-sky-400" /> Rain
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold ${
                inventory.rain > 0 ? 'bg-sky-900/80 text-sky-300' : 'bg-stone-700 text-stone-400'
              }`}
            >
              x{inventory.rain}
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">
            Pours heavily, nurturing all 4 adjacent plants by +2 value.
          </p>
        </button>
      </div>

      {/* Secondary Actions: Harvest & Rest */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        {/* Harvest Button */}
        <button
          id="harvest-btn"
          onClick={onHarvest}
          className={`
            flex items-center justify-between px-4 py-3 rounded-xl border font-medium text-sm transition-all duration-150 cursor-pointer
            ${
              readyHarvestCount > 0
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-emerald-400/50 shadow-lg shadow-emerald-950/50 ring-2 ring-emerald-400/30 animate-pulse'
                : 'bg-stone-800/80 border-stone-700 text-stone-300 hover:bg-stone-700/80'
            }
          `}
        >
          <span className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 ${readyHarvestCount > 0 ? 'text-amber-200' : 'text-emerald-400'}`} />
            Harvest Grid
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-black/30">
            {readyHarvestCount > 0 ? `${readyHarvestCount} Ready` : 'Scan (9+)'}
          </span>
        </button>

        {/* Rest & Refill Button */}
        <button
          id="rest-refill-btn"
          onClick={onRest}
          className="flex items-center justify-between px-4 py-3 rounded-xl border border-amber-900/40 bg-stone-800/80 hover:bg-amber-950/40 hover:border-amber-700/60 text-stone-200 font-medium text-sm transition-all duration-150 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-amber-400" /> Rest & Refill Items
          </span>
          <span className="text-[11px] text-amber-300/90 font-mono bg-amber-950/80 px-2 py-0.5 rounded">
            +2 All
          </span>
        </button>
      </div>
    </div>
  );
};
