/* Authored thermal reference data; the build derives actual use links. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasThermalDynamicsTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    entries: [
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction',
        title: 'Heat conduction through a wall',
        definition:
          'Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Heat conduction through a wall',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['steady heat conduction'],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-conduction',
        title: 'Steady wall conduction',
        definition:
          'Heat transfer through a homogeneous wall while maintained boundary temperatures and the internal temperature profile remain constant in time. Energy passes through the wall without requiring its temperature to keep rising.',
        example: 'A maintained difference of 20 K drives a steady heat rate.',
        readAs: 'Steady wall conduction',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['steady heat rate', 'total heat rate'],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-rate',
        title: 'Total heat-transfer rate',
        definition:
          'Energy transferred per unit time through the entire wall face. A watt is one joule per second. This total differs from heat flux, which is measured per unit area.',
        example: 'Q̇ = 100 W means 100 J transferred each second.',
        readAs: 'Total heat-transfer rate',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['surface heat flux', 'heat flux'],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-flux',
        title: 'Surface heat flux',
        definition:
          'Heat-transfer rate divided by the area normal to the heat-flow direction. Changing face area alone can change total heat rate while leaving heat flux unchanged.',
        example: '100 W / 0.5 m² = 200 W/m²',
        readAs: 'Surface heat flux',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['thermal resistance'],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-resistance',
        title: 'Thermal resistance of a wall',
        definition:
          'For this wall, thermal resistance is thickness divided by conductivity times face area, including when the face temperatures are equal. When the heat rate is positive, it also equals the maintained temperature difference divided by total heat rate. Its unit is kelvin per watt.',
        example: 'R_th = L/(kA)',
        readAs: 'Thermal resistance of a wall',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['temperature gradient'],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-gradient',
        title: 'Wall temperature gradient',
        definition:
          'The signed temperature change per distance across the wall. With position increasing from hot face to cold face, the gradient is nonpositive: negative for a positive temperature difference and zero for equal face temperatures. Its magnitude is the face-temperature difference divided by thickness.',
        example: 'A 20 K drop across 0.2 m has gradient −100 K/m.',
        readAs: 'Wall temperature gradient',
        symbols: [],
        tokens: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-deltat',
        title: 'Maintained face-temperature difference',
        definition:
          'Maintained face-temperature difference in this declared thermal experiment, measured in K. Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Maintained face-temperature difference',
        symbols: ['ΔT'],
        tokens: ['ΔT', '\\Delta T'],
        mathSymbols: ['ΔT', '\\Delta T'],
        lookupAliases: ['\\Delta T'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-conductivity',
        title: 'Thermal conductivity',
        definition:
          'Thermal conductivity in this declared thermal experiment, measured in W/(m·K). Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Thermal conductivity',
        symbols: ['k'],
        tokens: ['k'],
        mathSymbols: ['k'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-area',
        title: 'Wall face area',
        definition:
          'Wall face area in this declared thermal experiment, measured in m². Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Wall face area',
        symbols: ['A'],
        tokens: ['A'],
        mathSymbols: ['A'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-thickness',
        title: 'Wall thickness',
        definition:
          'Wall thickness in this declared thermal experiment, measured in m. Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Wall thickness',
        symbols: ['L'],
        tokens: ['L'],
        mathSymbols: ['L'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-output',
        title: 'Total steady heat rate',
        definition:
          'Total steady heat rate in this declared thermal experiment, measured in W. Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Total steady heat rate',
        symbols: ['Q̇'],
        tokens: ['Q̇', '\\dot Q', '\\dot{Q}'],
        mathSymbols: ['Q̇', '\\dot Q', '\\dot{Q}'],
        lookupAliases: ['\\dot Q', '\\dot{Q}'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-hottemperature',
        title: 'Hot face absolute temperature',
        definition:
          'Hot face absolute temperature in this declared thermal experiment, measured in K. Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Hot face absolute temperature',
        symbols: ['T_h'],
        tokens: ['T_h', 'Tₕ'],
        mathSymbols: ['T_h', 'Tₕ'],
        lookupAliases: ['Tₕ'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-symbol-coldtemperature',
        title: 'Cold face absolute temperature',
        definition:
          'Cold face absolute temperature in this declared thermal experiment, measured in K. Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
        example: 'Q̇ = k A ΔT / L',
        readAs: 'Cold face absolute temperature',
        symbols: ['T_c'],
        tokens: ['T_c'],
        mathSymbols: ['T_c'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'units',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_conduction',
          'thermal_dynamics_conduction_background'
        ],
        grammarCards: ['heat-conduction'],
        formulaCards: ['heat-conduction'],
        definitionCards: ['heat-conduction'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-conduction-units',
        title: 'Heat-rate and wall units',
        definition:
          'A watt is a joule per second. Heat flux has watts per square metre; conductivity has watts per metre per kelvin, and wall resistance has kelvin per watt.',
        example: 'Q̇ = 100 W; heat flux = 200 W/m²',
        readAs: 'Physical thermal units',
        symbols: ['W', 'W/m²', 'W/(m·K)', 'K/W', 'K/m', 'm²'],
        tokens: ['W', 'W/m²', 'W/(m·K)', 'K/W', 'K/m', 'm²']
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency',
        title: 'Heat-engine efficiency and its ceiling',
        definition:
          'For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Heat-engine efficiency and its ceiling',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['completed cycle', 'per cycle'],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-cycle',
        title: 'Heat-engine cycle',
        definition:
          'A sequence returning the engine to its initial thermodynamic state. Its internal-energy and entropy changes over a completed cycle are zero, while it can exchange heat and deliver work.',
        example: 'One cycle absorbs 200 J, delivers 60 J of work and rejects 140 J.',
        readAs: 'Heat-engine cycle',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['thermal efficiency', 'efficiency'],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-efficiency',
        title: 'Thermal efficiency',
        definition:
          'Work delivered divided by heat absorbed in a completed cycle. It is a dimensionless ratio and is distinct from power or the heat input itself.',
        example: 'η = 60 J / 200 J = 0.3',
        readAs: 'Thermal efficiency',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Carnot efficiency', 'Carnot ceiling', 'reversible ceiling'],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-carnot',
        title: 'Carnot efficiency ceiling',
        definition:
          'The reversible upper bound 1−T_c/T_h for an engine exchanging heat with two absolute-temperature reservoirs. The model fraction r chooses a hypothetical share of this bound.',
        example: 'At 600 K and 300 K, η_C = 0.5.',
        readAs: 'Carnot efficiency ceiling',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['rejected heat', 'heat rejected'],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-rejection',
        title: 'Heat rejected per cycle',
        definition:
          'The positive energy transferred to the cold reservoir after subtracting delivered work from absorbed heat. It remains distinct from work and from reservoir temperature.',
        example: 'Q_c = 200 J − 60 J = 140 J',
        readAs: 'Heat rejected per cycle',
        symbols: [],
        tokens: []
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['reservoir entropy production', 'entropy production'],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-entropy',
        title: 'Reservoir entropy production per cycle',
        definition:
          'The entropy increase of the two reservoirs together: rejected heat divided by cold temperature minus absorbed heat divided by hot temperature. It is zero at the declared reversible ceiling and positive below it. The cyclic engine has no net entropy change.',
        example: 'S_gen = Q_c/T_c − Q_h/T_h',
        readAs: 'Reservoir entropy production per cycle',
        symbols: [],
        tokens: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-reversiblefraction',
        title: 'Chosen fraction of the Carnot ceiling',
        definition:
          'Chosen fraction of the Carnot ceiling in this declared thermal experiment, measured in dimensionless. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Chosen fraction of the Carnot ceiling',
        symbols: ['r'],
        tokens: ['r'],
        mathSymbols: ['r'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-hottemperature',
        title: 'Hot reservoir absolute temperature',
        definition:
          'Hot reservoir absolute temperature in this declared thermal experiment, measured in K. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Hot reservoir absolute temperature',
        symbols: ['T_h'],
        tokens: ['T_h'],
        mathSymbols: ['T_h'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-coldtemperature',
        title: 'Cold reservoir absolute temperature',
        definition:
          'Cold reservoir absolute temperature in this declared thermal experiment, measured in K. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Cold reservoir absolute temperature',
        symbols: ['T_c'],
        tokens: ['T_c'],
        mathSymbols: ['T_c'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-heatinput',
        title: 'Heat absorbed from the hot reservoir per cycle',
        definition:
          'Heat absorbed from the hot reservoir per cycle in this declared thermal experiment, measured in J. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Heat absorbed from the hot reservoir per cycle',
        symbols: ['Q_h'],
        tokens: ['Q_h'],
        mathSymbols: ['Q_h'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-carnotefficiency',
        title: 'Carnot efficiency ceiling',
        definition:
          'Carnot efficiency ceiling in this declared thermal experiment, measured in dimensionless. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Carnot efficiency ceiling',
        symbols: ['η_C'],
        tokens: ['η_C', '\\eta_C'],
        mathSymbols: ['η_C', '\\eta_C'],
        lookupAliases: ['\\eta_C'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-efficiency',
        title: 'Chosen thermal efficiency',
        definition:
          'Chosen thermal efficiency in this declared thermal experiment, measured in dimensionless. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Chosen thermal efficiency',
        symbols: ['η'],
        tokens: ['η', '\\eta'],
        mathSymbols: ['η', '\\eta'],
        lookupAliases: ['\\eta'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-output',
        title: 'Work delivered per cycle',
        definition:
          'Work delivered per cycle in this declared thermal experiment, measured in J. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Work delivered per cycle',
        symbols: ['W_out'],
        tokens: ['W_out', 'W_{\\mathrm{out}}'],
        mathSymbols: ['W_out', 'W_{\\mathrm{out}}'],
        lookupAliases: ['W_{\\mathrm{out}}'],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-rejectedheat',
        title: 'Heat rejected to the cold reservoir per cycle',
        definition:
          'Heat rejected to the cold reservoir per cycle in this declared thermal experiment, measured in J. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Heat rejected to the cold reservoir per cycle',
        symbols: ['Q_c'],
        tokens: ['Q_c'],
        mathSymbols: ['Q_c'],
        lookupAliases: [],
        callableHeads: []
      },
      {
        category: 'card-notation',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-symbol-entropyproduction',
        title: 'Total reservoir entropy produced per cycle',
        definition:
          'Total reservoir entropy produced per cycle in this declared thermal experiment, measured in J/K. For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
        example: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
        readAs: 'Total reservoir entropy produced per cycle',
        symbols: ['S_gen'],
        tokens: ['S_gen', 'S_{\\mathrm{gen}}'],
        mathSymbols: ['S_gen', 'S_{\\mathrm{gen}}'],
        lookupAliases: ['S_{\\mathrm{gen}}'],
        callableHeads: []
      },
      {
        category: 'units',
        aliases: [],
        wordMatches: [],
        sourceKeys: [
          'thermal_dynamics_original_engine',
          'thermal_dynamics_engine_background',
          'thermal_dynamics_carnot_background',
          'thermal_dynamics_entropy_background'
        ],
        grammarCards: ['heat-engine-efficiency'],
        formulaCards: ['heat-engine-efficiency'],
        definitionCards: ['heat-engine-efficiency'],
        relatedIds: [],
        id: 'thermal-dynamics-heat-engine-efficiency-units',
        title: 'Cycle energy and reservoir entropy units',
        definition:
          'Joules measure energy transferred during one cycle. Joules per kelvin measure reservoir entropy change per cycle. Kelvin temperatures enter the reversible efficiency ratio.',
        example: 'W_out = 60 J; S_gen ≈ 0.133333 J/K',
        readAs: 'Physical thermal units',
        symbols: ['J', 'J/K'],
        tokens: ['J', 'J/K']
      }
    ],
    sources: {
      thermal_dynamics_original_conduction: {
        title: 'Mathcards · Original steady-wall experiment',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        note: 'Original bounded model, story and examples authored 2026-11-28; independent lesson review remains pending.',
        locator: 'content/cards/heat-conduction.json'
      },
      thermal_dynamics_original_engine: {
        title: 'Mathcards · Original two-reservoir cycle ledger',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        note: 'Original hypothetical fraction-of-Carnot parameter, story and examples authored 2026-11-28; independent lesson review remains pending.',
        locator: 'content/cards/heat-engine-efficiency.json'
      },
      thermal_dynamics_conduction_background: {
        title: 'OpenStax · University Physics Volume 2 §1.6',
        url: 'https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer',
        kind: 'open-textbook',
        verification:
          'Formula-level source checked online 2026-11-28 for steady conduction equation 1.9 only. This is not independent lesson review or exact-edition book verification.'
      },
      thermal_dynamics_engine_background: {
        title: 'OpenStax · University Physics Volume 2 §4.2',
        url: 'https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines',
        kind: 'open-textbook',
        verification:
          'Formula-level source checked online 2026-11-28 for cycle heat/work ledger and efficiency, equations 4.1–4.2 only. Exact B07 book mapping and independent lesson review remain pending.'
      },
      thermal_dynamics_carnot_background: {
        title: 'OpenStax · University Physics Volume 2 §4.5',
        url: 'https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle',
        kind: 'open-textbook',
        verification:
          'Formula-level source checked online 2026-11-28 for the reversible two-reservoir efficiency, equation 4.5 only. The r parameter is original, not a source engine-cycle law.'
      },
      thermal_dynamics_entropy_background: {
        title: 'OpenStax · University Physics Volume 2 §4.6',
        url: 'https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy',
        kind: 'open-textbook',
        verification:
          'Formula-level source checked online 2026-11-28 for reservoir entropy transfers and equation 4.8 only; independent review of the original lesson remains pending.'
      }
    }
  };
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  return freeze(data);
});
