# Scientific Research — Why Does a Metal Spoon Feel Colder Than a Wooden Spoon?

**Project:** `032-spoon-temperature`  
**Research Date:** 2026-12-19  
**Independence:** Conducted fresh from primary/educational physics and physiology sources only. `projects/voice-lab` and any prior same-topic experiments, scripts, transcripts, or recordings were kept closed.

## Verified Scientific Claims

- **C1 — Thermal equilibrium at room temperature:**  
  Two spoons (stainless steel and wood) left in the same room long enough settle to the exact same ambient temperature (typically ~20–22 °C / 68–72 °F), at which point net heat flow between each spoon and the surrounding room air stops.  
  - **Source URL:** https://www.exploratorium.edu/snacks/cold-metal  
  - **Source URL:** https://www.physicsclassroom.com/class/thermalP/Lesson-1/Rates-of-Heat-Transfer  
  - **Supporting passage (Exploratorium):** *"They both start at room temperature and are both colder than your hand. They do not feel equally cold because they carry heat away from your hand at different rates."*

- **C2 — Skin nerves detect skin-temperature change (heat flow), not object temperature directly:**  
  Human skin thermoreceptors are free nerve endings sensitive to shifts above (warm) or below (cold) normal body/skin temperature (~33 °C fingertip baseline vs ~20–22 °C room). When heat leaves your skin rapidly and cools the outer layer, cold-sensitive nerves fire and your brain reads the object as cold.  
  - **Source URL:** https://www.exploratorium.edu/snacks/cold-metal  
  - **Source URL:** https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception  
  - **Supporting passage (OpenStax A&P 2e):** *"...temperature, which is sensed through a thermoreceptor that is either sensitive to temperatures above (heat) or below (cold) normal body temperature."*

- **C3 — Large conductivity gap between stainless steel and wood:**  
  Stainless steel conducts heat much faster than wood. Published room/near-0 °C values: stainless steel `k ≈ 14 W/(m·°C)` (OpenStax University Physics Vol. 2 Table 1.5, near 0 °C) and nickel-chromium stainless steel `k ≈ 16.3 W/(m·K)` at 25 °C (Engineering ToolBox); wood `k ≈ 0.08–0.16 W/(m·°C)` (OpenStax Table 1.5), hardwoods `0.16 W/(m·K)`, softwoods `0.12 W/(m·K)` (Engineering ToolBox), and `0.04–0.12 W/(m·K)` (HyperPhysics). Metals transfer thermal energy efficiently via mobile electrons alongside lattice vibrations, whereas wood is an insulator with cellular structure and air pockets that impede heat flow.  
  - **Source URL:** https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer  
  - **Source URL:** https://www.engineeringtoolbox.com/thermal-conductivity-d_429.html  
  - **Source URL:** https://openstax.org/books/college-physics-2e/pages/14-5-conduction  
  - **Source URL:** http://hyperphysics.phy-astr.gsu.edu/hbase/Tables/thrcn.html

- **C4 — Divergent heat transfer on touch:**  
  When a warmer fingertip contacts a room-temperature metal spoon, heat leaves the skin and spreads rapidly into the bulk of the metal, keeping the contact surface and skin relatively cool. When touching wood, heat flows slowly and warms the thin surface spot beneath the finger, sharply slowing further heat loss so the skin stays warmer.  
  - **Source URL:** https://www.exploratorium.edu/snacks/cold-metal  
  - **Source URL:** https://openstax.org/books/college-physics-2e/pages/14-5-conduction

- **C5 — Reversal above skin temperature:**  
  Because heat flows from higher temperature to lower temperature (and conduction rate scales with thermal conductivity), if both spoons are warmed *above* skin temperature, heat flows *into* the hand from both spoons. Metal delivers heat into the skin much faster than wood, so the metal spoon feels *hotter* rather than colder.  
  - **Source URL:** https://openstax.org/books/college-physics-2e/pages/14-5-conduction  
  - **Source URL:** https://www.physicsclassroom.com/class/thermalP/Lesson-1/Rates-of-Heat-Transfer

## Visual Accuracy Constraints
- Show both spoons resting together on the same room-temperature kitchen counter so thermal equilibrium (`C1`) is plausible from frame 0.
- Use a single consistent room temperature reading (e.g., `22°C`) on a kitchen probe/surface thermometer touching both spoons — never invent different readings or fake laboratory stats.
- Illustrate fingertip skin as **warmer** (~`33°C`, warm amber/coral tint) than the room (`22°C`, soft neutral/slate-blue tint).
- Show heat arrows/energy pulses flowing **from finger -> spoon** at room temperature (`C4`), and reversing **from spoon -> finger** when both spoons are warmed above skin temperature (`C5`).
- In the microscopic cutaway:
  - Stainless steel: ordered metal lattice with fast-moving glowing free-electron/energy carriers sweeping warmth away down the handle.
  - Wood: fibrous cellular grain with tiny air-pocket cavities keeping thermal energy clustered near the contact surface.
- Avoid showing literal ice crystals or frost on room-temperature metal as if it were frozen; use cool blue heat-loss tinting or thermal-map colouring clearly paired with the matching `22°C` reading so viewers never misread the spoon as actually icy.
- Never depict a viewer grabbing a dangerously hot spoon from a stove/oven. Show warm sunlit/heated comparison symbolically (above skin temperature) as a clean safe thought experiment.

## Uncertainty & Scope Notes
- **Thermal effusivity nuance:** Strictly speaking, the *transient* contact temperature and initial heat flux right when skin touches an object depend on **thermal effusivity** $e = \sqrt{k \rho c}$ (conductivity $k$, density $\rho$, and specific heat capacity $c$ combined), not conductivity alone. In the stainless steel vs. wood comparison, metal's conductivity *and* density are vastly greater, so saying metal "carries heat away fast" while wood "traps heat near the surface" is faithful for everyday understanding. Avoid claiming a single universal multiplier like "always 100×" in voiceover because wood species, grain direction, moisture, and stainless alloy grade vary (`~87×` to `~200×` depending on pair).
- **Duration of contact:** After prolonged contact with a tiny thin metal spoon, it can eventually warm up toward finger temperature too. Our script frames initial touch and normal bulk spoons accurately.
- **No unverified absolute skin claim:** Fingertip temperature varies with ambient air and circulation; ~32–35 °C is typical, so voiceover simply says "warmer than the room" and visuals use `~33°C` as an illustrative label only if needed (or keep purely relative `Warmer` / `Cooler` labels).
