# DIY Audio upgrade paths — workplan

**Goal:** Primary-nav page (peer to Towing) for tech-minded DIY owners and pro installers/system designers covering Grenadier factory radio (base + premium) upgrades to three packages (L1–L3), with vehicle signal tap-point options.

**Live target:** https://grenadier-ten.vercel.app · trunk `master` · Filbey/e61 independent framing

## Packages (intent)

| Level | Intent |
|-------|--------|
| **L1** | Powered sub + cabin sound treatment; minimal invasive taps |
| **L2** | Mid path — e.g. DSP/amp for fronts + sub, better speakers or coax upgrades (define from research) |
| **L3** | Separates; high-end 5-ch DSP amp + remote DSP profiles; sub on ch5 or bridged 5/6 of 6-ch amp |

## Agent wave

1. OSINT — factory HU/amp/speaker configs, base vs premium, known tap points, forums/install writeups  
2. Package design — L1/L2/L3 signal flow, BOM guidance, installer notes, tap-point matrix  
3. Implement — Audio primary nav-tab in `index.html` (`audio.html` deep-link shim); match design tokens; push `master`
