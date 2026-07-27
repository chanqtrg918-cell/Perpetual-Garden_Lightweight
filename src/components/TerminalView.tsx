import React, { useState } from 'react';
import { Tile, Inventory } from '../types';
import { Terminal, CornerDownLeft } from 'lucide-react';

interface TerminalViewProps {
  grid: Tile[][];
  inventory: Inventory;
  maxGrowth: number;
  onPlant: (r: number, c: number) => void;
  onSunshine: (r: number, c: number) => void;
  onRain: (r: number, c: number) => void;
  onHarvest: () => void;
  onRest: () => void;
  onReset: () => void;
}

export const TerminalView: React.FC<TerminalViewProps> = ({
  grid,
  inventory,
  maxGrowth,
  onPlant,
  onSunshine,
  onRain,
  onHarvest,
  onRest,
  onReset,
}) => {
  const [inputCommand, setInputCommand] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "=== THE PERPETUAL GARDEN (C-Engine Terminal Mode) ===",
    "Pure C, Standard Library Emulation. Safe, Secure, and Portable.",
    "Type 1-5 or commands like 'plant 0 1', 'sun 1 2', 'rain 2 3', 'harvest', 'rest'.",
  ]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputCommand.trim();
    if (!cmd) return;

    const newLogs = [...terminalOutput, `> ${cmd}`];
    const parts = cmd.split(/\s+/);
    const action = parts[0];

    if (action === '1' || action.toLowerCase() === 'plant') {
      const r = parseInt(parts[1], 10);
      const c = parseInt(parts[2], 10);
      if (!isNaN(r) && !isNaN(c) && r >= 0 && r < 4 && c >= 0 && c < 4) {
        onPlant(r, c);
        newLogs.push(`Executed: Planted seed at coordinate (${r}, ${c}).`);
      } else {
        newLogs.push("Prompt: Enter row (0-3) and column (0-3) e.g., '1 0 2' or 'plant 0 2'");
      }
    } else if (action === '2' || action.toLowerCase() === 'sun' || action.toLowerCase() === 'sunshine') {
      const r = parseInt(parts[1], 10);
      const c = parseInt(parts[2], 10);
      if (!isNaN(r) && !isNaN(c) && r >= 0 && r < 4 && c >= 0 && c < 4) {
        onSunshine(r, c);
        newLogs.push(`Executed: Radiated Sunshine at (${r}, ${c}). Adjacent tiles boosted by +1.`);
      } else {
        newLogs.push("Prompt: Enter row (0-3) and column (0-3) e.g., '2 1 1' or 'sun 1 1'");
      }
    } else if (action === '3' || action.toLowerCase() === 'rain') {
      const r = parseInt(parts[1], 10);
      const c = parseInt(parts[2], 10);
      if (!isNaN(r) && !isNaN(c) && r >= 0 && r < 4 && c >= 0 && c < 4) {
        onRain(r, c);
        newLogs.push(`Executed: Poured Rain at (${r}, ${c}). Adjacent tiles nurtured by +2.`);
      } else {
        newLogs.push("Prompt: Enter row (0-3) and column (0-3) e.g., '3 2 2' or 'rain 2 2'");
      }
    } else if (action === '4' || action.toLowerCase() === 'harvest') {
      onHarvest();
      newLogs.push("Executed: Harvest scan routine executed on 4x4 matrix.");
    } else if (action === '5' || action.toLowerCase() === 'rest') {
      onRest();
      newLogs.push("Executed: Rested peacefully. Resources refueled (+2 all).");
    } else if (action.toLowerCase() === 'reset' || action.toLowerCase() === 'clear') {
      if (action.toLowerCase() === 'reset') onReset();
      newLogs.length = 0;
      newLogs.push("Terminal output cleared.");
    } else {
      newLogs.push("Unknown command. Select an action (1-5): 1=Plant, 2=Sunshine, 3=Rain, 4=Harvest, 5=Rest");
    }

    setTerminalOutput(newLogs);
    setInputCommand('');
  };

  return (
    <div className="w-full max-w-2xl bg-black border border-stone-800 rounded-2xl p-4 font-mono text-xs shadow-2xl space-y-4">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-2 text-stone-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-500" />
          <span className="text-emerald-400 font-bold">garden.c [C-Standard Sandbox]</span>
        </div>
        <span className="text-[10px] text-stone-600">CC0-1.0 Universal</span>
      </div>

      {/* Standard ASCII Render from garden.c */}
      <div className="bg-stone-950 p-4 rounded-xl border border-stone-900 text-emerald-400 leading-relaxed font-mono whitespace-pre">
        {"=== THE PERPETUAL GARDEN ===\n"}
        {"Place items to watch numbers grow. Pure peace.\n\n"}
        {grid.map((row, r) => (
          <div key={`term-row-${r}`}>
            {row.map((tile, c) => {
              if (tile.value > 0) {
                return `[${tile.symbol}:${tile.value}] `;
              } else {
                return `[ ${tile.symbol} ] `;
              }
            })}
          </div>
        ))}
        {"\n============================\n"}
        {`Your Inventory:\n`}
        {`1. Fern Seed x${inventory.fern}\n`}
        {`2. Sunshine  x${inventory.sunshine} (Boosts adjacent value by 1)\n`}
        {`3. Rain      x${inventory.rain} (Nurtures adjacent value by 2)\n`}
        {`4. Harvest Grid (Clear completed ${maxGrowth}-value crops)\n`}
        {`5. Rest & Refill Items\n`}
        {"============================\n"}
      </div>

      {/* Command Output Stream */}
      <div className="bg-stone-950 p-3 rounded-xl border border-stone-900 h-32 overflow-y-auto space-y-1 text-stone-300 font-mono text-[11px]">
        {terminalOutput.map((line, idx) => (
          <div key={idx} className={line.startsWith('>') ? 'text-amber-400 font-semibold' : ''}>
            {line}
          </div>
        ))}
      </div>

      {/* Terminal Input Form */}
      <form onSubmit={handleCommandSubmit} className="flex items-center gap-2">
        <span className="text-emerald-500 font-bold">&gt;</span>
        <input
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          placeholder="Type '1 0 2' to plant at (0,2), or '2 1 1', '4' for harvest, '5' for rest"
          className="flex-1 bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-emerald-500 font-mono text-xs"
        />
        <button
          type="submit"
          className="px-3 py-2 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-semibold rounded-lg flex items-center gap-1 transition-colors"
        >
          Exec <CornerDownLeft className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
};
