# Scientific Research — Fresh Pineapple vs. Canned Pineapple in Gelatin Jelly

**Project:** `030-pineapple` (`v2` — *The Science of Strange Combos*)  
**Primary Educational & Biochemical Sources Verified:**
1. **McGill University Office for Science and Society** — Schwarcz, Joe PhD (20 Mar 2017). *Why can't I use fresh pineapple to make Jell-O?* (`https://www.mcgill.ca/oss/article/general-science-you-asked/why-cant-i-use-fresh-pineapple-make-jell-o` — directly fetched HTTP 200).
2. **Journal of Chemical Education** — Jacobsen, Erica (May 1999). *Soup or Salad? Investigating the Action of Enzymes in Fruit on Gelatin.* Vol. 76, Issue 5, p. 624A (`https://pubs.acs.org/doi/10.1021/ed076p624` — bibliographic DOI verified via CrossRef & OpenAlex APIs + classroom lab literature summaries; direct ACS landing URL returned HTTP 403 automated block).
3. **Science Buddies** — *Solidifying Science: Which Fruits Can Ruin Your Gelatin Dessert?* (`https://www.sciencebuddies.org/stem-activities/solidifying-science-which-fruits-can-ruin-your-gelatin-dessert` — verified via web search summary; direct host returned HTTP 403 automated block).

---

## Script-to-Claim Mapping (Revised Script — 60 Words)

| Script Line | Mapped Claim(s) | Visual Guardrail Applied |
| :--- | :--- | :--- |
| *Both desserts contain pineapple. So why does only one jiggle?* | Setup (`C1`, `C4`, `C5`) | Comparable gelatin desserts, fruit quantities, and cooling duration; immediate pour vs. wobble contrast. |
| *Fresh pineapple hides an enzyme called bromelain.* | `C1` | Cut fresh pineapple section transitions into globular `bromelain` catalyst inside juice (no creatures). |
| *As gelatin cools, its protein chains normally form a network that traps water.* | `C3` | Protein gelatin network traps water pockets cleanly upon cooling (scoped to gelatin, not agar/pectin). |
| *But bromelain cuts those chains apart, leaving the mixture runny.* | `C2`, `C4` | Cleavage synced to *cuts* without scissors; shortened fragments compare directly against runny liquid. |
| *During canning, heat disables the enzyme.* | `C5` | Thermal canning steam unfolds bromelain shape cleanly without charring fruit or destroying atoms. |
| *And that's why canned pineapple gives you a wobbly dessert instead of a puddle!* | `C4`, `C5` | Firm wobbling canned dome paired beside liquid fresh puddle inside the same kitchen tabletop world. |

## Verified Mechanism & Scientific Findings

1. **Gelatin Forms a Water-Trapping Protein Network (`C3`):**  
   Gelatin does not occur directly in nature as free dessert powder; it is manufactured from collagen, an abundant structural animal protein (McGill OSS 2017). Processing unravels collagen's intertwined protein chains into soluble polypeptides. When gelatin powder dissolves in warm water and is allowed to cool under suitable refrigeration/cooling conditions, those elongated protein chains associate and cross-link into a three-dimensional microscopic mesh ("network") that physically traps water inside, creating a firm, elastic, wobbling gel (`McGill OSS 2017`).

2. **Fresh Pineapple Contains Proteolytic Bromelain (`C1`):**  
   Fresh pineapple (*Ananas comosus*) contains active proteolytic enzymes known collectively as **bromelain** (a protease complex capable of breaking peptide bonds in proteins), just as fresh papaya contains papain and fresh kiwi contains actinidin (`McGill OSS 2017`; `Jacobsen 1999`; `Science Buddies`).

3. **Bromelain Cleaves Gelatin Protein Chains, Preventing Gel Network Formation (`C2`, `C4`):**  
   When fresh pineapple pieces or juice are mixed into cooling gelatin solution, bromelain binds gelatin polypeptide chains and hydrolyzes (cleaves) them into shorter peptide fragments (`McGill OSS 2017`; `Jacobsen 1999`). Because intact long chains are required to span and cross-link across water pockets, cleaved short fragments cannot establish a continuous three-dimensional protein mesh—causing the fresh-pineapple gelatin dessert to remain runny liquid ("soup") instead of setting firm (`McGill OSS 2017`; `Jacobsen 1999`).

4. **Canning Heat Inactivates Bromelain (`C5`):**  
   Bromelain itself is a folded protein whose catalytic function depends on its specific 3D conformation. Commercial canning exposes pineapple to pasteurization / thermal processing heat, which **denatures** (unfolds/alters the structure of) the bromelain enzyme and destroys its protein-cleaving activity (`McGill OSS 2017`; `Jacobsen 1999`; `Science Buddies`). Because denatured bromelain in canned pineapple can no longer cleave gelatin chains, the intact protein network forms cleanly upon cooling and the canned-pineapple jelly sets normally.

5. **Scope Limits & Pedagogical Accuracy Guardrails:**  
   - **Gelatin-Only Scope:** This cleavage reaction occurs specifically in **protein-based gelatin** desserts. Plant-based **agar-agar** (derived from seaweed) and **pectin** are **carbohydrate polysaccharides**, not proteins, so bromelain does not digest agar gels (`agar-gelatin chemistry reference`). Visuals and captions identify the dessert strictly as gelatin jelly.  
   - **No Living Creatures / No Literal Scissors / No Chemical Burning:** Bromelain is depicted strictly as a representative 3D folded protein/enzyme structure with an active cleft (`PDB-inspired globular pocket`), never as a living bug/monster, metal scissors, or caustic acid burning the fruit or ceramic plate.  
   - **Non-Instantaneous Reaction & Time Compression:** Protein cleavage and gel cooling take place over minutes to hours in a kitchen setting, not instantaneously. Both experiments use equal molds, equal fruit volume, equal ruby gelatin base, and comparable cooling time, with **explicit illustrative time compression** documented in production notes.  
   - **Safe Heat Representation:** Heat inactivation is shown via gentle warm canning/steam ambiance causing the enzyme's representative folded pocket to unfold/relax so gelatin chains pass intact—never flaming/charring pineapple and never implying visible steam alone proves exact industrial sterilization temperatures.
