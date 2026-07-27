import React, { useState, useEffect } from 'react';
import { Tile, Inventory, ActionTool, LogEntry, Stats } from './types';
import { GardenGrid } from './components/GardenGrid';
import { InventoryPanel } from './components/InventoryPanel';
import { ActionLog } from './components/ActionLog';
import { ZenStats } from './components/ZenStats';
import { TerminalView } from './components/TerminalView';
import { audioSynth } from './utils/audio';
import { Sprout, Sun, CloudRain, Sparkles, Terminal, LayoutGrid, Info, Heart, HelpCircle } from 'lucide-react';

const GRID_SIZE = 4;
const MAX_GROWTH = 9;

export const App: React.FC = () => {
  // 1. Initialize 4x4 Grid Matrix
  const createEmptyGrid = (): Tile[][] => {
    const grid: Tile[][] = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row: Tile[] = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        row.push({ value: 0, symbol: '.' });
      }
      grid.push(row);
    }
    return grid;
  };

  const [grid, setGrid] = useState<Tile[][]>(createEmptyGrid);

  // 2. Initial Inventory from garden.c (Fern=3, Sunshine=2, Rain=2)
  const [inventory, setInventory] = useState<Inventory>({
    fern: 3,
    sunshine: 2,
    rain: 2,
  });

  // Active Tool & Mode State
  const [selectedTool, setSelectedTool] = useState<ActionTool>('plant');
  const [viewMode, setViewMode] = useState<'graphical' | 'terminal'>('graphical');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  // Statistics & Logs
  const [stats, setStats] = useState<Stats>({
    totalHarvested: 0,
    totalPlanted: 0,
    sunshineApplied: 0,
    rainApplied: 0,
    restingCount: 0,
  });

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init',
      timestamp: new Date().toLocaleTimeString(),
      message: 'The Perpetual Garden initialized. Select seeds or resources to cultivate life.',
      type: 'system',
    },
  ]);

  const addLog = (message: string, type: LogEntry['type']) => {
    const entry: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type,
    };
    setLogs((prev) => [entry, ...prev.slice(0, 49)]);
  };

  // Ready Harvest Count Scan
  const getReadyHarvestCount = (): number => {
    let count = 0;
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (grid[r][c].value >= MAX_GROWTH) {
          count++;
        }
      }
    }
    return count;
  };

  // Action 1: Plant Fern Seed
  const handlePlant = (r: number, c: number) => {
    if (inventory.fern <= 0) {
      addLog('Out of Fern Seeds! Select "Rest & Refill Items" to replenish.', 'system');
      return;
    }

    if (grid[r][c].value > 0) {
      addLog(`Tile (${r}, ${c}) already has a growing plant [${grid[r][c].symbol}:${grid[r][c].value}]. Select an empty tile.`, 'system');
      return;
    }

    const nextGrid = grid.map((row) => [...row]);
    nextGrid[r][c] = { value: 1, symbol: 'F', cropName: 'Fern', plantedAt: Date.now() };

    setGrid(nextGrid);
    setInventory((prev) => ({ ...prev, fern: prev.fern - 1 }));
    setStats((prev) => ({ ...prev, totalPlanted: prev.totalPlanted + 1 }));

    audioSynth.playPlantSound();
    addLog(`Planted Fern seed ('F') at coordinate (${r}, ${c}).`, 'plant');
  };

  // Action 2: Apply Sunshine (+1 value to orthogonal adjacent plants)
  const handleSunshine = (r: number, c: number) => {
    if (inventory.sunshine <= 0) {
      addLog('Out of Sunshine! Select "Rest & Refill Items" to replenish.', 'system');
      return;
    }

    const nextGrid = grid.map((row) => [...row]);
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    let affectedCount = 0;

    for (let i = 0; i < 4; i++) {
      const nr = r + dr[i];
      const nc = c + dc[i];

      if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
        if (nextGrid[nr][nc].value > 0) {
          nextGrid[nr][nc].value = Math.min(MAX_GROWTH, nextGrid[nr][nc].value + 1);
          affectedCount++;
        }
      }
    }

    setGrid(nextGrid);
    setInventory((prev) => ({ ...prev, sunshine: prev.sunshine - 1 }));
    setStats((prev) => ({ ...prev, sunshineApplied: prev.sunshineApplied + 1 }));

    audioSynth.playSunshineSound();
    addLog(`Radiated Sunshine at (${r}, ${c}). Nurtured ${affectedCount} adjacent plant(s) (+1 value).`, 'sunshine');
  };

  // Action 3: Apply Rain (+2 value to orthogonal adjacent plants)
  const handleRain = (r: number, c: number) => {
    if (inventory.rain <= 0) {
      addLog('Out of Rain! Select "Rest & Refill Items" to replenish.', 'system');
      return;
    }

    const nextGrid = grid.map((row) => [...row]);
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    let affectedCount = 0;

    for (let i = 0; i < 4; i++) {
      const nr = r + dr[i];
      const nc = c + dc[i];

      if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
        if (nextGrid[nr][nc].value > 0) {
          nextGrid[nr][nc].value = Math.min(MAX_GROWTH, nextGrid[nr][nc].value + 2);
          affectedCount++;
        }
      }
    }

    setGrid(nextGrid);
    setInventory((prev) => ({ ...prev, rain: prev.rain - 1 }));
    setStats((prev) => ({ ...prev, rainApplied: prev.rainApplied + 1 }));

    audioSynth.playRainSound();
    addLog(`Poured Rain at (${r}, ${c}). Nourished ${affectedCount} adjacent plant(s) (+2 value).`, 'rain');
  };

  // Click Handler on Tile
  const handleTileClick = (r: number, c: number) => {
    if (selectedTool === 'plant') {
      handlePlant(r, c);
    } else if (selectedTool === 'sunshine') {
      handleSunshine(r, c);
    } else if (selectedTool === 'rain') {
      handleRain(r, c);
    } else {
      // If no tool selected, give tile details
      const tile = grid[r][c];
      if (tile.value > 0) {
        addLog(`Selected tile (${r}, ${c}): ${tile.cropName || 'Fern'} [${tile.symbol}] at stage ${tile.value}/${MAX_GROWTH}.`, 'system');
      } else {
        addLog(`Selected tile (${r}, ${c}): Empty soil. Choose 'Fern Seed' to plant here.`, 'system');
      }
    }
  };

  // Action 4: Harvest Completed Crops (value >= 9)
  const handleHarvest = () => {
    let harvestedCount = 0;
    const nextGrid = grid.map((row) => [...row]);

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (nextGrid[r][c].value >= MAX_GROWTH) {
          nextGrid[r][c] = { value: 0, symbol: '.' };
          harvestedCount++;
        }
      }
    }

    if (harvestedCount > 0) {
      setGrid(nextGrid);
      setStats((prev) => ({ ...prev, totalHarvested: prev.totalHarvested + harvestedCount }));
      audioSynth.playHarvestSound();
      addLog(`Harvest complete! Cleared ${harvestedCount} mature plant(s) from the grid.`, 'harvest');
    } else {
      addLog(`Harvest scan complete: No mature crops currently at stage ${MAX_GROWTH}.`, 'system');
    }
  };

  // Action 5: Rest & Refill Resources (+2 all)
  const handleRest = () => {
    setInventory((prev) => ({
      fern: prev.fern + 2,
      sunshine: prev.sunshine + 2,
      rain: prev.rain + 2,
    }));
    setStats((prev) => ({ ...prev, restingCount: prev.restingCount + 1 }));

    audioSynth.playRestSound();
    addLog('Rested peacefully in the shade. Refueled +2 Fern Seeds, +2 Sunshine, +2 Rain!', 'rest');
  };

  // Reset Garden
  const handleReset = () => {
    if (confirm('Reset garden board to initial empty state?')) {
      setGrid(createEmptyGrid());
      setInventory({ fern: 3, sunshine: 2, rain: 2 });
      addLog('Garden grid matrix reset to safe default initial state.', 'system');
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioSynth.setMuted(nextMuted);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-emerald-800 selection:text-emerald-100">
      {/* Top Header Navigation */}
      <header className="border-b border-stone-800/80 bg-stone-900/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-md shadow-emerald-950">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight font-serif text-stone-100 flex items-center gap-2">
                The Perpetual Garden
                <span className="text-xs font-mono font-normal text-emerald-400/90 px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800/60">
                  CC0-1.0
                </span>
              </h1>
              <p className="text-[11px] text-stone-400 hidden sm:block">
                Ultra-portable zero-dependency numerical sandbox mechanics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle: Graphical vs Terminal */}
            <div className="flex items-center p-1 bg-stone-900 rounded-xl border border-stone-800 text-xs font-mono">
              <button
                id="view-graphical-btn"
                onClick={() => setViewMode('graphical')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'graphical'
                    ? 'bg-emerald-800 text-white font-semibold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Graphical
              </button>
              <button
                id="view-terminal-btn"
                onClick={() => setViewMode('terminal')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'terminal'
                    ? 'bg-emerald-800 text-white font-semibold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" /> Terminal
              </button>
            </div>

            <button
              onClick={() => setShowGuide(!showGuide)}
              className="p-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition-colors"
              title="Guide & Rules"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mechanics Guide Drawer / Banner */}
      {showGuide && (
        <div className="bg-emerald-950/40 border-b border-emerald-800/50 text-emerald-100 text-xs px-4 py-3">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-semibold text-emerald-300 flex items-center gap-1.5">
                <Info className="w-4 h-4" /> Engine Mechanics (Zero-External-Dependencies C Architecture):
              </p>
              <p className="text-emerald-200/80 leading-relaxed max-w-4xl">
                1. <strong>4x4 Grid Matrix</strong>: Plant seeds to establish growth stages (1-9). <br />
                2. <strong>Resource Proximity Cross-Checks</strong>: Sunshine & Rain target a coordinate and scan the 4 direct orthogonal cross-axes (Up, Down, Left, Right) to boost adjacent crops by +1 (Sunshine) or +2 (Rain). <br />
                3. <strong>Harvest</strong>: Clear mature stage-9 crops to free up grid space. <br />
                4. <strong>Rest</strong>: Infinite zen refill mechanism replenishing items.
              </p>
            </div>
            <button
              onClick={() => setShowGuide(false)}
              className="px-2.5 py-1 bg-emerald-900/80 hover:bg-emerald-800 rounded font-mono text-[11px]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {viewMode === 'graphical' ? (
          <>
            {/* Left Column: 4x4 Grid & Inventory */}
            <div className="lg:col-span-7 flex flex-col items-center space-y-6">
              <GardenGrid
                grid={grid}
                selectedTool={selectedTool}
                selectedCropSymbol="F"
                onTileClick={handleTileClick}
                maxGrowth={MAX_GROWTH}
              />

              <InventoryPanel
                inventory={inventory}
                selectedTool={selectedTool}
                onSelectTool={setSelectedTool}
                onHarvest={handleHarvest}
                onRest={handleRest}
                onReset={handleReset}
                isMuted={isMuted}
                onToggleMute={toggleMute}
                readyHarvestCount={getReadyHarvestCount()}
              />
            </div>

            {/* Right Column: Statistics & Action Logs */}
            <div className="lg:col-span-5 space-y-6 w-full">
              <ZenStats stats={stats} />
              <ActionLog logs={logs} onClearLogs={() => setLogs([])} />
            </div>
          </>
        ) : (
          /* C Terminal Emulation View */
          <div className="lg:col-span-12 flex justify-center py-4">
            <TerminalView
              grid={grid}
              inventory={inventory}
              maxGrowth={MAX_GROWTH}
              onPlant={handlePlant}
              onSunshine={handleSunshine}
              onRain={handleRain}
              onHarvest={handleHarvest}
              onRest={handleRest}
              onReset={handleReset}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-900 py-4 px-4 text-center text-xs text-stone-500 font-mono">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>The Perpetual Garden — Pure C & Web Assembly Engine</span>
          <span className="flex items-center gap-1 text-stone-400">
            Created with <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" /> CC0 Public Domain
          </span>
        </div>
      </footer>
    </div>
  );
};
