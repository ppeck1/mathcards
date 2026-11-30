/* Reference providers register data; content never executes imported programs. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports,
    api = factory(
      node ? require('./systems-terms.js') : root.AtlasSystemsTerms,
      node ? require('./inference-terms.js') : root.AtlasInferenceTerms,
      node ? require('./number-foundation-terms.js') : root.AtlasNumberFoundationTerms,
      node ? require('./spatial-foundation-terms.js') : root.AtlasSpatialFoundationTerms,
      node ? require('./dynamics-extension-terms.js') : root.AtlasDynamicsExtensionTerms,
      node ? require('./algebra-extension-terms.js') : root.AtlasAlgebraExtensionTerms,
      node ? require('./algorithm-extension-terms.js') : root.AtlasAlgorithmExtensionTerms,
      node ? require('./distribution-extension-terms.js') : root.AtlasDistributionExtensionTerms,
      node ? require('./analysis-extension-terms.js') : root.AtlasAnalysisExtensionTerms,
      node ? require('./discrete-extension-terms.js') : root.AtlasDiscreteExtensionTerms,
      node ? require('./estimation-extension-terms.js') : root.AtlasEstimationExtensionTerms,
      node ? require('./sampling-extension-terms.js') : root.AtlasSamplingExtensionTerms,
      node ? require('./design-extension-terms.js') : root.AtlasDesignExtensionTerms,
      node ? require('./comparison-extension-terms.js') : root.AtlasComparisonExtensionTerms,
      node ? require('./number-extension-terms.js') : root.AtlasNumberExtensionTerms,
      node ? require('./geometry-extension-terms.js') : root.AtlasGeometryExtensionTerms,
      node ? require('./number-insight-terms.js') : root.AtlasNumberInsightTerms,
      node ? require('./plane-geometry-terms.js') : root.AtlasPlaneGeometryTerms,
      node ? require('./spatial-insight-terms.js') : root.AtlasSpatialInsightTerms,
      node ? require('./neural-bridge-terms.js') : root.AtlasNeuralBridgeTerms,
      node ? require('./information-bridge-terms.js') : root.AtlasInformationBridgeTerms,
      node ? require('./physics-bridge-terms.js') : root.AtlasPhysicsBridgeTerms,
      node ? require('./local-completion-terms.js') : root.AtlasLocalCompletionTerms,
      node ? require('./atlas-route-terms.js') : root.AtlasRouteTerms,
      node ? require('./essential-number-terms.js') : root.AtlasEssentialNumberTerms,
      node ? require('./essential-space-terms.js') : root.AtlasEssentialSpaceTerms,
      node ? require('./essential-change-terms.js') : root.AtlasEssentialChangeTerms,
      node ? require('./measurement-geometry-terms.js') : root.AtlasMeasurementGeometryTerms,
      node ? require('./measurement-models-terms.js') : root.AtlasMeasurementModelsTerms,
      node ? require('./duel-terms.js') : root.AtlasDuelTerms,
      node ? require('./strategy-terms.js') : root.AtlasStrategyTerms,
      node ? require('./thermal-dynamics-terms.js') : root.AtlasThermalDynamicsTerms,
      node ? require('./neural-dynamics-terms.js') : root.AtlasNeuralDynamicsTerms,
      node ? require('./order-structures-terms.js') : root.AtlasOrderStructuresTerms,
      node ? require('./statistical-physics-terms.js') : root.AtlasStatisticalPhysicsTerms
    );
  if (node) module.exports = api;
  root.AtlasExpansionTerms = api;
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  function (
    Systems,
    Inference,
    Numbers,
    SpaceModels,
    DynamicsModels,
    AlgebraModels,
    AlgorithmModels,
    DistributionModels,
    AnalysisModels,
    DiscreteModels,
    EstimationModels,
    SamplingModels,
    DesignModels,
    ComparisonModels,
    NumberExtensions,
    GeometryExtensions,
    NumberInsights,
    PlaneGeometry,
    SpatialInsights,
    NeuralBridges,
    InformationBridges,
    PhysicsBridges,
    LocalCompletion,
    AtlasRoutes,
    EssentialNumber,
    EssentialSpace,
    EssentialChange,
    MeasurementGeometry,
    MeasurementModels,
    Duel,
    Strategy,
    ThermalDynamics,
    NeuralDynamics,
    OrderStructures,
    StatisticalPhysics
  ) {
    'use strict';
    const entries = new Map(),
      sources = {};
    for (const provider of [
      Systems,
      Inference,
      Numbers,
      SpaceModels,
      DynamicsModels,
      AlgebraModels,
      AlgorithmModels,
      DistributionModels,
      AnalysisModels,
      DiscreteModels,
      EstimationModels,
      SamplingModels,
      DesignModels,
      ComparisonModels,
      NumberExtensions,
      GeometryExtensions,
      NumberInsights,
      PlaneGeometry,
      SpatialInsights,
      NeuralBridges,
      InformationBridges,
      PhysicsBridges,
      LocalCompletion,
      AtlasRoutes,
      EssentialNumber,
      EssentialSpace,
      EssentialChange,
      MeasurementGeometry,
      MeasurementModels,
      Duel,
      Strategy,
      ThermalDynamics,
      NeuralDynamics,
      OrderStructures,
      StatisticalPhysics
    ].filter(Boolean)) {
      for (const entry of provider.entries) {
        const previous = entries.get(entry.id),
          merged = { ...previous, ...entry };
        for (const key of [
          'symbols',
          'tokens',
          'mathSymbols',
          'aliases',
          'sourceKeys',
          'grammarCards',
          'formulaCards',
          'lookupAliases',
          'relatedIds',
          'excludedFormulaCards'
        ]) {
          if (
            previous &&
            ['grammarCards', 'formulaCards'].includes(key) &&
            !Array.isArray(previous[key])
          ) {
            delete merged[key];
            continue;
          }
          if (previous?.[key] || entry[key])
            merged[key] = [...new Set([...(previous?.[key] || []), ...(entry[key] || [])])];
        }
        entries.set(entry.id, merged);
      }
      Object.assign(sources, provider.sources);
    }
    return Object.freeze({
      entries: Object.freeze([...entries.values()]),
      sources: Object.freeze(sources)
    });
  }
);
