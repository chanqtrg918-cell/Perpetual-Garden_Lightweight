import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tile, ActionTool } from '../types';
import { Sun, CloudRain, Sparkles, Sprout, Flower2, TreePine, Leaf, Check } from 'lucide-react';

interface GardenGridProps {
  grid: Tile[][];
  selectedTool: ActionTool;
  selectedCropSymbol: string;
  onTileClick: (r: number, c: number) => void;
  maxGrowth: number;
}

export const GardenGrid: React.FC<GardenGridProps> = ({
  grid,
  selectedTool,
  selectedCropSymbol,
  onTileClick,
  maxGrowth,
}) => {
  const [hoveredCell, setHoveredCell] = useState<{ r: number; c: number } | null>(null);

  // Calculate affected cells for cross-coordinate resources (Sunshine / Rain)
  const isCellAffected = (r: number, c: number): boolean => {
    if (!hoveredCell || (selectedTool !== 'sunshine' && selectedTool !== 'rain')) return false;

    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];

    for (let i = 0; i < 4; i++) {
      const nr = hoveredCell.r + dr[i];
      const nc = hoveredCell.c + dc[i];
      if (nr === r && nc === c) {
        return true;
      }
    }
    return false;
  };

  const getCropIcon = (symbol: string, value: number) => {
    if (value === 0) return null;

    // Symbol representations
    switch (symbol) {
      case 'F':
        return value >= maxGrowth ? (
          <TreePine className="w-8 h-8 text-emerald-400 animate-bounce" />
        ) : value >= 5 ? (
          <Sprout className="w-7 h-7 text-emerald-500" />
        ) : (
          <Leaf className="w-5 h-5 text-emerald-600 opacity-90" />
        );
      case 'S':
        return value >= maxGrowth ? (
          <Flower2 className="w-8 h-8 text-amber-300 animate-bounce" />
        ) : (
          <Sprout className="w-6 h-6 text-amber-500" />
        );
      default:
        return value >= maxGrowth ? (
          <Sparkles className="w-8 h-8 text-teal-300 animate-bounce" />
        ) : (
          <Sprout className="w-6 h-6 text-teal-500" />
        );
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* 4x4 Grid Container */}
      <div className="relative p-4 sm:p-6 bg-stone-900/90 border border-stone-800 rounded-2xl shadow-2xl backdrop-blur-md">
        {/* Subtle coordinate labels header */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-2 text-center text-xs font-mono text-stone-500 font-medium">
          <span>COL 0</span>
          <span>COL 1</span>
          <span>COL 2</span>
          <span>COL 3</span>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {grid.map((row, r) =>
            row.map((tile, c) => {
              const isTargetHovered = hoveredCell?.r === r && hoveredCell?.c === c;
              const isAdjacentAffected = isCellAffected(r, c);
              const isMature = tile.value >= maxGrowth;

              return (
                <motion.button
                  key={`${r}-${c}`}
                  id={`tile-${r}-${c}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onMouseEnter={() => setHoveredCell({ r, c })}
                  onMouseLeave={() => setHoveredCell(null)}
                  onClick={() => onTileClick(r, c)}
                  className={`
                    relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl flex flex-col items-center justify-between p-2.5 transition-all duration-200 border text-left overflow-hidden cursor-pointer
                    ${
                      isMature
                        ? 'bg-gradient-to-br from-emerald-950/80 to-stone-900 border-emerald-500/60 shadow-lg shadow-emerald-950/40'
                        : tile.value > 0
                        ? 'bg-stone-800/80 border-stone-700/80 hover:border-emerald-700/50'
                        : 'bg-stone-900/60 border-stone-800/80 hover:border-stone-700/60 hover:bg-stone-800/40'
                    }
                    ${
                      isTargetHovered && selectedTool === 'plant' && tile.value === 0
                        ? 'border-emerald-500 bg-emerald-950/30 ring-2 ring-emerald-500/20'
                        : ''
                    }
                    ${
                      isTargetHovered && (selectedTool === 'sunshine' || selectedTool === 'rain')
                        ? selectedTool === 'sunshine'
                          ? 'border-amber-400 bg-amber-950/30'
                          : 'border-sky-400 bg-sky-950/30'
                        : ''
                    }
                    ${
                      isAdjacentAffected && tile.value > 0
                        ? selectedTool === 'sunshine'
                          ? 'border-amber-400/80 bg-amber-950/40 ring-2 ring-amber-400/30 scale-102'
                          : 'border-sky-400/80 bg-sky-950/40 ring-2 ring-sky-400/30 scale-102'
                        : ''
                    }
                  `}
                >
                  {/* Row/Col coordinate indicator */}
                  <div className="w-full flex items-center justify-between text-[10px] font-mono text-stone-500 z-10">
                    <span>({r},{c})</span>
                    {isMature && (
                      <span className="px-1 py-0.2 bg-emerald-500/20 text-emerald-300 text-[9px] rounded font-semibold tracking-wider uppercase">
                        Ready
                      </span>
                    )}
                  </div>

                  {/* Tile content icon / visual symbol */}
                  <div className="flex-1 flex items-center justify-center my-1 z-10">
                    <AnimatePresence mode="wait">
                      {tile.value > 0 ? (
                        <motion.div
                          key={`tile-${r}-${c}-v${tile.value}`}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="flex flex-col items-center justify-center gap-0.5"
                        >
                          {getCropIcon(tile.symbol, tile.value)}
                        </motion.div>
                      ) : (
                        <span className="text-stone-700 font-mono text-lg font-light">.</span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Growth value bar or count */}
                  <div className="w-full z-10">
                    {tile.value > 0 ? (
                      <div className="w-full space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-stone-400 font-medium">[{tile.symbol}]</span>
                          <span
                            className={
                              isMature ? 'text-emerald-400 font-bold' : 'text-stone-300 font-medium'
                            }
                          >
                            {tile.value}/{maxGrowth}
                          </span>
                        </div>
                        {/* Progress meter */}
                        <div className="w-full bg-stone-950/80 h-1.5 rounded-full overflow-hidden border border-stone-800">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(tile.value / maxGrowth) * 100}%` }}
                            className={`h-full rounded-full transition-all duration-300 ${
                              isMature
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-300'
                                : tile.value >= 5
                                ? 'bg-emerald-500'
                                : 'bg-emerald-700'
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full text-center text-[10px] font-mono text-stone-600 tracking-wide">
                        Empty Soil
                      </div>
                    )}
                  </div>

                  {/* Cross-check cursor preview overlay */}
                  {isAdjacentAffected && tile.value > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px] rounded-xl z-20 pointer-events-none"
                    >
                      {selectedTool === 'sunshine' ? (
                        <div className="flex items-center gap-1 px-2 py-1 bg-amber-500/90 text-amber-950 font-bold text-xs rounded-md shadow-md">
                          <Sun className="w-3.5 h-3.5 animate-spin-slow" /> +1
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-2 py-1 bg-sky-500/90 text-sky-950 font-bold text-xs rounded-md shadow-md">
                          <CloudRain className="w-3.5 h-3.5 animate-bounce" /> +2
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
