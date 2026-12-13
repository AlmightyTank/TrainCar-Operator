# TrainCar Operator

One continuous train. Earth first. The universe next.

A single-player, offline-first, 2D side-scrolling incremental train tycoon planned for Windows, Android and Web using Godot 4.x and GDScript. Normal gameplay uses one continuous train; the approved recovery-only depot preserves owned stock while restoring productive service. Build a train long enough to encircle Earth, then extend it into space without resetting progress.

## Planning status
v0.0A merged (PR #1); v0.0B merged (PR #2); v0.0C merged (PR #3); v0.0D merged (PR #4); v0.0E merged (PR #5); v0.0F merged (PR #6); v0.0G merged (PR #7); v0.0H baseline merged (PR #8); H.1.1 owner-approved specification refinement awaiting follow-up merge. Gameplay is not implemented.

- [Master game design](docs/GAME_DESIGN.md)
- [Development roadmap](docs/ROADMAP.md)
- [Decision register](docs/DECISIONS.md)
- [Acceptance requirements](docs/ACCEPTANCE.md)

No hosted dependencies, CI workflows, commercial SDKs or deployment are authorized in this slice.

## Train simulation planning
- [Train simulation](docs/TRAIN_SIMULATION.md)
- [Rolling stock](docs/ROLLING_STOCK.md)
- [Locomotives](docs/LOCOMOTIVES.md)
- [Operating mechanics](docs/OPERATING_MECHANICS.md)
- [v0.0B acceptance](docs/acceptance/V0.0B_ACCEPTANCE.md)

## Economy planning
- [ECONOMY.md](docs/ECONOMY.md)
- [CARGO_SYSTEMS.md](docs/CARGO_SYSTEMS.md)
- [FREIGHT_CONTRACTS.md](docs/FREIGHT_CONTRACTS.md)
- [PRICING_AND_SCALING.md](docs/PRICING_AND_SCALING.md)
- [ECONOMIC_RECOVERY.md](docs/ECONOMIC_RECOVERY.md)
- [V0.0C_ACCEPTANCE.md](docs/acceptance/V0.0C_ACCEPTANCE.md)

## World progression planning
- [WORLD_PROGRESSION.md](docs/WORLD_PROGRESSION.md)
- [EARTH_CAMPAIGN.md](docs/EARTH_CAMPAIGN.md)
- [COSMIC_CAMPAIGN.md](docs/COSMIC_CAMPAIGN.md)
- [ENVIRONMENTS.md](docs/ENVIRONMENTS.md)
- [INFRASTRUCTURE.md](docs/INFRASTRUCTURE.md)
- [V0.0D_ACCEPTANCE.md](docs/acceptance/V0.0D_ACCEPTANCE.md)

## Research and automation
- [RESEARCH_SYSTEM.md](docs/RESEARCH_SYSTEM.md)
- [TECHNOLOGY_TREE.md](docs/TECHNOLOGY_TREE.md)
- [UPGRADE_SYSTEM.md](docs/UPGRADE_SYSTEM.md)
- [MANUFACTURING.md](docs/MANUFACTURING.md)
- [AUTOMATION.md](docs/AUTOMATION.md)
- [OFFLINE_PROGRESSION.md](docs/OFFLINE_PROGRESSION.md)
- [V0.0E_ACCEPTANCE.md](docs/acceptance/V0.0E_ACCEPTANCE.md)

## Visual and UI planning
- [VISUAL_DESIGN.md](docs/VISUAL_DESIGN.md)
- [ROLLING_STOCK_ART.md](docs/ROLLING_STOCK_ART.md)
- [ENVIRONMENT_ART.md](docs/ENVIRONMENT_ART.md)
- [UI_DESIGN.md](docs/UI_DESIGN.md)
- [TRAIN_NAVIGATION.md](docs/TRAIN_NAVIGATION.md)
- [INPUT_ACCESSIBILITY.md](docs/INPUT_ACCESSIBILITY.md)
- [TUTORIAL_UX.md](docs/TUTORIAL_UX.md)
- [V0.0F_ACCEPTANCE.md](docs/acceptance/V0.0F_ACCEPTANCE.md)

## Technical planning
- [TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md)
- [EXACT_ARITHMETIC.md](docs/EXACT_ARITHMETIC.md)
- [AGGREGATED_TRAIN_STORAGE.md](docs/AGGREGATED_TRAIN_STORAGE.md)
- [SIMULATION_ENGINE.md](docs/SIMULATION_ENGINE.md)
- [COMMAND_PROTOCOL.md](docs/COMMAND_PROTOCOL.md)
- [SAVE_PERSISTENCE.md](docs/SAVE_PERSISTENCE.md)
- [OFFLINE_SETTLEMENT.md](docs/OFFLINE_SETTLEMENT.md)
- [PLATFORM_ARCHITECTURE.md](docs/PLATFORM_ARCHITECTURE.md)
- [PERFORMANCE_BUDGETS.md](docs/PERFORMANCE_BUDGETS.md)
- [V0.0G_ACCEPTANCE.md](docs/acceptance/V0.0G_ACCEPTANCE.md)

## Balance and release planning
- [BALANCE_DESIGN.md](docs/BALANCE_DESIGN.md)
- [ECONOMIC_SIMULATIONS.md](docs/ECONOMIC_SIMULATIONS.md)
- [VEHICLE_BALANCE.md](docs/VEHICLE_BALANCE.md)
- [RESEARCH_MANUFACTURING_BALANCE.md](docs/RESEARCH_MANUFACTURING_BALANCE.md)
- [AUTOMATION_OFFLINE_BALANCE.md](docs/AUTOMATION_OFFLINE_BALANCE.md)
- [ECONOMIC_EXPLOIT_AUDIT.md](docs/ECONOMIC_EXPLOIT_AUDIT.md)
- [MONETIZATION.md](docs/MONETIZATION.md)
- [PRIVACY_PLATFORM_COMPLIANCE.md](docs/PRIVACY_PLATFORM_COMPLIANCE.md)
- [RELEASE_ACCEPTANCE.md](docs/RELEASE_ACCEPTANCE.md)
- [IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md)
- [V0.0H_ACCEPTANCE.md](docs/acceptance/V0.0H_ACCEPTANCE.md)
- [V0.0H_BALANCE_REFERENCE.md](docs/acceptance/V0.0H_BALANCE_REFERENCE.md)

## H.1 pacing review
- [Progression pacing](docs/PROGRESSION_PACING.md)
- [Economic scaling](docs/ECONOMIC_SCALING.md)
- [Candidate V2](docs/BALANCE_REVISION_V2.md)
- [H.1 acceptance](docs/acceptance/V0.0H1_ACCEPTANCE.md)

## Owner approval — 2026-12-13
[Final economic calibration](docs/FINAL_ECONOMIC_CALIBRATION.md) and [approval package](docs/BALANCE_V2_APPROVAL.md): owner-approved design baseline, runtime acceptance pending.

- [H.1.1 acceptance](docs/acceptance/V0.0H11_ACCEPTANCE.md)
- [Final documentation audit](docs/acceptance/V0.0H11_DOCUMENTATION_AUDIT.md)


## Local foundation
Godot 4.8-stable standard (matching templates). Open project.godot or run `python tools/validate_foundation.py --godot /path/to/godot`. Static-only checks: `python tools/validate_foundation.py`. See [foundation setup](docs/FOUNDATION_SETUP.md), [dependency inventory](docs/DEPENDENCY_INVENTORY.md) and [acceptance](docs/acceptance/V0.0I_ACCEPTANCE.md). Gameplay disabled. No runtime smoke or export claimed.
