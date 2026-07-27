# The Perpetual Garden 🌿🔢

An ultra-portable, zero-dependency mathematical numerical sandbox engineered to run inside a standard text terminal framework. Built with **100% pure standard C library dependencies** to maximize portable security, architectural clarity, and cross-platform compatibility. 

Can it run Doom? Let's find out if it can host a garden.

---

## 🎯 Engine Mechanics (For Porters & Modders)
If you are porting this terminal project to another language or system (Python terminal, Rust console, retro hardware, or embedded microcontrollers), here is the underlying structural architecture to replicate:

1. **The Grid Matrix:** The garden state maps to a strict $4 \times 4$ array (`GRID_SIZE = 4`). Each coordinate manages an explicit value parameter (0 for empty space, 1–9 for growth stages) and a character symbol descriptor.
2. **Resource Proximity Cross-Checks:** Applying growth items (Sunshine or Rain) targets an exact structural coordinate. The engine must scan the direct cross-axes (Up, Down, Left, Right) using strict spatial boundaries to increment adjacent plant matrices without exceeding a maximum cap (`MAX_GROWTH = 9`).
3. **Growth Math Scales:** 
   - **Fern Seeds:** Initializes an empty array index to a baseline growth state of `1` with an identifying symbol string (`'F'`).
   - **Sunshine:** Radiates outward, boosting all adjacent existing coordinate values by `1`.
   - **Rain:** Pours down heavily, nourishing all adjacent existing coordinate values by `2`.
4. **The Endless Zen Loop:** There are no ticking countdown clocks, high scores, or catastrophic failure parameters. If resources hit 0, an internal resting state function cleanly refuels inventory variables.
5. **Harvest Routines:** Scanning the board registers coordinates holding value keys $\ge 9$. Executing a harvest clears matching spaces back to safe default symbols (`'.'`) and returns the soil indices back to 0.

---

## 🛠️ Repository Architecture
To maintain an ironclad defense against modern supply-chain script vulnerabilities, this project enforces an absolute **Zero-External-Dependencies** mandate:

* `garden.c` - Core monolithic source file housing data arrays, cross-coordinate validation math, and basic UI console printing engines.
* `LICENSE` - Creative Commons Zero v1.0 Universal (CC0-1.0 Public Domain Dedication).

---

## 🚀 Compiling & Running

Because the engine relies solely on the standard header files (`stdio.h`, `stdlib.h`, `time.h`), you can compile this natively on virtually any machine using a standard C compiler (like `gcc` or `clang`).

### On Linux / macOS Terminal:
```bash
gcc garden.c -o garden
./garden
