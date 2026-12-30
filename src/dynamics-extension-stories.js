/* Authored continuation data; no clocks or private state. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasDynamicsExtensionStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    stories: [
      {
        id: 'story:dynamics-extension:hysteresis',
        slug: 'hysteresis',
        scene: 'hysteresis-continuation',
        unit: 'position units',
        title: 'Why can the same dial setting hold two different positions?',
        eyebrow: 'History, movement and local coordinates',
        presentation: {
          compact: true,
          controlHint:
            'Change one declared input and follow the same state through text, calculation and marks.'
        },
        summary:
          'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.',
        context:
          'A dial tilts a toy mechanism with two possible resting wells. Choose the initial sweep direction, then compare steps 20 and 60. Both put the dial at zero. Does the mechanism settle in the same well each time?',
        question: 'Why can the same dial setting hold two different positions?',
        variables: [
          {
            key: 'steps',
            label: 'Sweep step k',
            min: 0,
            max: 80,
            step: 1,
            unit: 'steps',
            discrete: true,
            symbol: 'k'
          }
        ],
        parameters: {
          steps: 20,
          history: 'up-down'
        },
        goal: { kind: 'exploration' },
        conclusion:
          'The dial alone cannot tell you the position. The direction of the previous sweep can keep the system on a different branch.',
        conclusionTemplate:
          'At step {{steps}} the dial reads {{bias}} and the mechanism rests on the {{branch}} branch. At zero, the outward and return sweeps reach opposite wells.',
        timeline: {
          key: 'steps',
          from: 0,
          to: 80,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the mathematical object in view',
            body: 'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.',
            formula: 'x³ − x − b = 0; retain the nearest stable branch',
            focusLabel: 'The object and the rule',
            focusDescription:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Change Sweep step k',
            body: 'Step {{steps}} places the dial at {{bias}}. At steps 20 and 60, compare the direction of approach.',
            formula: 'k={{steps}}',
            focusLabel: 'Selected input',
            focusDescription:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Follow the calculation',
            body: 'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.',
            formula: 'b={{bias}}; selected x={{currentX}}; switches={{snaps}}',
            focusLabel: 'The evaluated intermediate quantities',
            focusDescription:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Read the result in its setting',
            body: 'The selected resting position is {{output}} on the {{branch}} branch.',
            formula: 'b={{bias}}; selected x={{currentX}}; switches={{snaps}}',
            focusLabel: 'Current result',
            focusDescription:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Select the history',
            template: 'k={{steps}}; {{phase}}',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            role: 'intermediate',
            label: 'Read the current control',
            template: 'b={{bias}}',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            role: 'output',
            label: 'Keep the remembered branch',
            template: 'x={{output}}; {{branch}} branch',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          }
        ]
      },
      {
        id: 'story:dynamics-extension:gradient-flow',
        slug: 'gradient-flow',
        scene: 'gradient-flow-continuation',
        unit: 'cost units',
        title: 'What makes a continuously corrected position lose potential?',
        eyebrow: 'A camera mount · continuous alignment',
        presentation: {
          stage: 'spatial',
          controlHint:
            'Move time along the exact path, or change a return rate to reshape the bowl. The viewing angle changes the picture only.'
        },
        summary:
          'An ideal camera mount continuously corrects two normalized alignment errors. Follow its exact path and read the falling cost above that same point.',
        context:
          'An ideal camera mount begins with normalized horizontal and vertical alignment errors (2,1). Its controller continuously reduces each error at its selected return rate. The bowl height is a constructed cost, not physical height: V=(a x²+b y²)/2. Time follows the exact exponential response; changing a or b changes both the response and the cost bowl. This is a normalized teaching model, not a device calibration.',
        question: 'What makes a continuously corrected position lose potential?',
        assumptions: [
          'This is a normalized camera-alignment teaching model with fixed initial errors (2,1), not a measured device calibration.',
          'Both return rates remain positive. Each coordinate follows its exact exponential response; no numerical integration steps are used.',
          'Cost is the stated positive quadratic potential. Its units and the normalized setting coordinates are distinct, and the view uses a declared vertical display scale.',
          'The local velocity tangent is a scaled instantaneous direction, not a prediction of the finite future trajectory.'
        ],
        sourceRefs: ['source:dynamics-extension:gradient'],
        conclusion:
          'Both alignment errors decay exponentially toward zero. Along this exact response the cost derivative is minus the squared gradient norm, so the cost decreases toward its minimum without reaching it at a finite displayed time.',
        conclusionTemplate:
          'At t={{time}}, the errors are ({{x}},{{y}}), the cost is {{cost}}, and its rate is {{dissipation}}. The exact response approaches alignment continuously; the local tangent describes its current direction.',
        variables: [
          {
            key: 'time',
            label: 'Elapsed time t',
            min: 0,
            max: 5,
            step: 0.05,
            unit: 'time units',
            symbol: 't'
          },
          {
            key: 'a',
            label: 'Horizontal return rate a',
            min: 0.25,
            max: 2,
            step: 0.05,
            unit: 'per time unit',
            symbol: 'a'
          },
          {
            key: 'b',
            label: 'Vertical return rate b',
            min: 0.25,
            max: 2,
            step: 0.05,
            unit: 'per time unit',
            symbol: 'b'
          }
        ],
        parameters: {
          time: 1,
          a: 1,
          b: 0.5
        },
        goal: { kind: 'exploration' },
        timeline: {
          key: 'time',
          from: 0,
          to: 5,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Start from the same misalignment',
            body: 'Start at (2,1). Horizontal rate a={{a}} and vertical rate b={{b}} define one cost bowl, whose starting cost is {{initialCost}}.',
            formula: 'V(x,y) = ({{a}}x² + {{b}}y²)/2',
            focusLabel: 'The bowl measures the remaining misalignment',
            focusDescription:
              'The fixed starting point lies on the same evaluated cost surface as every later point. The height axis shows cost units.'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Follow time into both coordinates',
            body: 'At time t={{time}}, the mount has errors x={{x}} and y={{y}}. The cyan path ends at this exact current point.',
            formula: 'x=2e^(−{{a}}×{{time}})={{x}}; y=e^(−{{b}}×{{time}})={{y}}',
            focusLabel: 'Time selects the endpoint of the continuous path',
            focusDescription:
              'The path samples the analytic response up to the selected time. It does not turn elapsed time into a sequence of numerical updates.'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Read the current correction direction',
            body: 'Here the gradient is ({{gradientX}},{{gradientY}}). The controller moves against it with velocity ({{velocityX}},{{velocityY}}); the gold tangent shows that local direction.',
            formula: '(dx/dt,dy/dt)=(−{{gradientX}},−{{gradientY}})=({{velocityX}},{{velocityY}})',
            focusLabel: 'The tangent connects the gradient to motion',
            focusDescription:
              'The displayed tangent includes its vertical cost rate. Its endpoint is a scaled local direction, not a future solution point.'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Check how quickly the cost falls',
            body: 'At the selected time, the cost is {{cost}}. Its current rate {{dissipation}} equals minus the squared gradient length, so this ideal response keeps reducing cost.',
            formula: 'V={{cost}}; dV/dt=−({{gradientX}}²+{{gradientY}}²)={{dissipation}}',
            focusLabel: 'The selected point and cost rate describe one state',
            focusDescription:
              'The mint point is the evaluated current state. Bowl height and color share a fixed cost scale; rate is reported separately in cost units per time unit.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose the elapsed time',
            template: 't={{time}}; a={{a}}; b={{b}}',
            description:
              'Time chooses the current state; the two rates determine the bowl and its response.'
          },
          {
            role: 'intermediate',
            label: 'Resolve the two coordinates',
            template: 'x=2e^(−at)={{x}}; y=e^(−bt)={{y}}',
            description:
              'The exact exponential coordinates locate the same point shown on the surface.'
          },
          {
            role: 'output',
            label: 'Read the falling cost',
            template: 'V={{output}}; dV/dt={{dissipation}}',
            description:
              'The cost is the actual surface value; its derivative is minus the squared gradient norm, not a finite cost difference.'
          }
        ]
      },
      {
        id: 'story:dynamics-extension:circle-manifold',
        slug: 'circle-manifold',
        scene: 'circle-manifold-continuation',
        unit: 'chart units',
        title: 'Can a smooth circle need a second coordinate map?',
        eyebrow: 'History, movement and local coordinates',
        presentation: {
          compact: true,
          controlHint:
            'Change one declared input and follow the same state through text, calculation and marks.'
        },
        summary:
          'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.',
        context:
          'A marker moves around a circular track. To give its position one straight-line coordinate, project a line from a chosen pole through the marker. The coordinate grows large near that pole and is unavailable at the pole itself. Switch the projection pole: the track and marker stay in place while their coordinate changes.',
        question: 'Can a smooth circle need a second coordinate map?',
        variables: [
          {
            key: 'angle',
            label: 'Position angle θ (degrees)',
            min: -180,
            max: 180,
            step: 1,
            unit: 'degrees',
            symbol: 'θ'
          }
        ],
        parameters: {
          angle: 30,
          pole: 'north'
        },
        goal: { kind: 'exploration' },
        conclusion:
          'Each chart omits its projection pole. Switch poles to give the omitted point a finite coordinate.',
        timeline: {
          key: 'angle',
          from: -180,
          to: 180,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the mathematical object in view',
            body: 'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.',
            formula: 'u = x/(1−y) or x/(1+y)',
            focusLabel: 'The object and the rule',
            focusDescription:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Change Position angle θ (degrees)',
            body: 'The marker is at {{angle}} degrees. Switch the projection pole to change the chart while keeping the marker fixed.',
            formula: 'θ={{angle}}',
            focusLabel: 'Selected input',
            focusDescription:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Follow the calculation',
            body: 'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.',
            formula: 'Point ({{x}},{{y}}); u≈{{x}} / {{denominator}} ≈ {{output}}',
            focusLabel: 'The evaluated intermediate quantities',
            focusDescription:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Read the result in its setting',
            body: 'The chart coordinate is {{output}}; the chosen chart can omit its own pole.',
            formula: 'Point ({{x}},{{y}}); u≈{{x}} / {{denominator}} ≈ {{output}}',
            focusLabel: 'Current result',
            focusDescription:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose the track position',
            template: 'θ={{angle}} degrees; {{chartLabel}}',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            role: 'intermediate',
            label: 'Locate the circle point',
            template: 'Point ({{x}},{{y}}); denominator≈{{denominator}}',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            role: 'output',
            label: 'Read the chosen chart',
            template: 'u≈{{x}} / {{denominator}} ≈ {{output}}',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          }
        ]
      },
      {
        id: 'story:dynamics-extension:sphere-manifold',
        slug: 'sphere-manifold',
        scene: 'sphere-manifold-continuation',
        unit: 'chart units',
        title: 'How can a curved sphere have two local coordinates?',
        eyebrow: 'History, movement and local coordinates',
        presentation: {
          compact: true,
          controlHint:
            'Change one declared input and follow the same state through text, calculation and marks.'
        },
        summary:
          'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.',
        context:
          'A marker travels from the southern hemisphere to the northern hemisphere. Project from one pole onto a plane to read two coordinates. Try latitude +90° or −90° afterward. At the omitted pole, switch the projection pole to recover the coordinates.',
        question: 'How can a curved sphere have two local coordinates?',
        variables: [
          {
            key: 'latitude',
            label: 'Latitude φ (degrees)',
            min: -90,
            max: 90,
            step: 1,
            unit: 'degrees',
            symbol: 'φ'
          },
          {
            key: 'longitude',
            label: 'Longitude λ (degrees)',
            min: -180,
            max: 180,
            step: 1,
            unit: 'degrees',
            symbol: 'λ'
          }
        ],
        parameters: {
          latitude: 20,
          longitude: 35,
          pole: 'north'
        },
        goal: { kind: 'exploration' },
        conclusion:
          'A pair of coordinates locates a point away from the chosen projection pole. Changing charts keeps the point on the same unit sphere.',
        conclusionTemplate:
          'The plane coordinates are ({{u}}, {{v}}). Their distance from the plane origin is about {{output}}. Switching poles changes the chart while the globe stays the same.',
        timeline: {
          key: 'latitude',
          from: -75,
          to: 75,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the mathematical object in view',
            body: 'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.',
            formula: '(u,v) = (x,y)/(1−z) or (x,y)/(1+z)',
            focusLabel: 'The object and the rule',
            focusDescription:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Change Latitude φ (degrees)',
            body: 'At latitude {{latitude}}° and longitude {{longitude}}°, follow the ray from the selected pole to the plane.',
            formula: 'φ={{latitude}}',
            focusLabel: 'Selected input',
            focusDescription:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Follow the calculation',
            body: 'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.',
            formula: '(u,v)=({{u}},{{v}}); plane radius={{output}}',
            focusLabel: 'The evaluated intermediate quantities',
            focusDescription:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Read the result in its setting',
            body: 'The chart-plane radius is {{output}}. The sphere itself still has radius one.',
            formula: '(u,v)=({{u}},{{v}}); plane radius={{output}}',
            focusLabel: 'Current result',
            focusDescription:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose the globe location',
            template: 'φ={{latitude}}; λ={{longitude}} degrees; {{chartLabel}}',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            role: 'intermediate',
            label: 'Locate the sphere point',
            template: '(u,v)≈({{x}},{{y}})/{{denominator}}',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            role: 'output',
            label: 'Read two plane coordinates',
            template: 'u={{u}}; v={{v}}; radius={{output}}',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          }
        ]
      },
      {
        id: 'story:dynamics-extension:structural-stability',
        slug: 'structural-stability',
        scene: 'structural-stability-continuation',
        unit: 'equilibria',
        title: 'What survives when the correction rule itself changes?',
        eyebrow: 'History, movement and local coordinates',
        presentation: {
          compact: true,
          controlHint:
            'Change one declared input and follow the same state through text, calculation and marks.'
        },
        summary:
          'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.',
        context:
          'Compare two toy alignment rules. One always pulls toward a shifted target; the other is balanced at a fold. Move a small offset in the rule rather than moving the starting position. One family keeps a single attracting balance point, while the critical family can gain or lose balance points.',
        question: 'What survives when the correction rule itself changes?',
        variables: [
          {
            key: 'perturbation',
            label: 'Rule perturbation ε',
            min: -0.5,
            max: 0.5,
            step: 0.01,
            unit: 'model units',
            symbol: 'ε'
          }
        ],
        parameters: {
          perturbation: 0.2,
          family: 'hyperbolic'
        },
        goal: { kind: 'exploration' },
        conclusion:
          'Compare the number and type of equilibria before and after the change. Moving an equilibrium can preserve the pattern, while creating or losing one changes it.',
        conclusionTemplate:
          '{{classification}}. A shifted equilibrium can keep its type. A change in the number of equilibria changes the pattern.',
        timeline: {
          key: 'perturbation',
          from: -0.5,
          to: 0.5,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the mathematical object in view',
            body: 'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.',
            formula: 'fε(x)=−x+ε or ε−x²',
            focusLabel: 'The object and the rule',
            focusDescription:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Change Rule perturbation ε',
            body: 'The offset is {{perturbation}}. Compare the number of zeros of the original rule with the shifted one.',
            formula: 'ε={{perturbation}}',
            focusLabel: 'Selected input',
            focusDescription:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Follow the calculation',
            body: 'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.',
            formula: 'ε={{perturbation}}; equilibria={{output}}; {{classification}}',
            focusLabel: 'The evaluated intermediate quantities',
            focusDescription:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Read the result in its setting',
            body: 'Equilibrium count = {{output}}. {{classification}}.',
            formula: 'ε={{perturbation}}; equilibria={{output}}; {{classification}}',
            focusLabel: 'Current result',
            focusDescription:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Change the rule offset',
            template: 'ε={{perturbation}}',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            role: 'intermediate',
            label: 'Solve for balance',
            template: 'Roots: {{rootLabel}}',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            role: 'output',
            label: 'Compare the phase pattern',
            template: 'Equilibrium count = {{output}}; {{classification}}',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          }
        ]
      }
    ],
    quantities: {
      hysteresis: {
        steps: {
          label: 'Sweep step k',
          role: 'input',
          unit: 'steps',
          description:
            'The declared Sweep step k input, under the conditions of this bounded mathematical family.'
        },
        history: {
          label: 'Initial sweep direction',
          role: 'input',
          unit: '',
          description:
            'The declared Initial sweep direction input, under the conditions of this bounded mathematical family.'
        },
        output: {
          label: 'Hysteresis and remembered branches result',
          role: 'output',
          unit: 'position units',
          description:
            'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
        },
        bias: {
          label: 'Current dial control',
          role: 'intermediate',
          unit: '',
          description: 'The current control on the declared outward or returning sweep.'
        },
        currentX: {
          label: 'Selected resting position',
          role: 'output',
          unit: '',
          description: 'The numerical stable root retained by the declared preceding history.'
        },
        branch: {
          label: 'Remembered well',
          role: 'output',
          unit: '',
          description: 'Names the left or right stable branch currently retained.'
        },
        snaps: {
          label: 'Completed branch switches',
          role: 'intermediate',
          unit: '',
          description: 'Counts switches in the displayed history, not an observed switching rate.'
        },
        phase: {
          label: 'Current sweep direction',
          role: 'input',
          unit: '',
          description: 'Distinguishes the first sweep from the return through the same controls.'
        },
        x: {
          label: 'Horizontal position',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal component of the same point or exact trajectory.'
        },
        y: {
          label: 'Vertical or second position',
          role: 'intermediate',
          unit: '',
          description: 'The second component of the same point in its stated coordinate frame.'
        },
        z: {
          label: 'Sphere height coordinate',
          role: 'intermediate',
          unit: '',
          description: 'The third Cartesian component of the unit-sphere point.'
        },
        cost: {
          label: 'Current quadratic potential',
          role: 'output',
          unit: '',
          description: 'The potential evaluated at the current exact continuous-time position.'
        },
        dissipation: {
          label: 'Rate of potential change',
          role: 'intermediate',
          unit: '',
          description: 'Minus the squared gradient norm along this exact gradient-flow solution.'
        },
        gradientX: {
          label: 'Horizontal gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal derivative a x of the quadratic potential.'
        },
        gradientY: {
          label: 'Vertical gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The vertical derivative b y of the quadratic potential.'
        },
        u: {
          label: 'First chart coordinate',
          role: 'output',
          unit: '',
          description:
            'Numerical coordinate in the selected stereographic chart, absent at its own pole.'
        },
        v: {
          label: 'Second chart coordinate',
          role: 'output',
          unit: '',
          description: 'The second plane coordinate in the selected sphere chart.'
        },
        denominator: {
          label: 'Projection denominator',
          role: 'intermediate',
          unit: '',
          description: 'The selected denominator 1 minus or plus the pole-axis component.'
        },
        chartRadius: {
          label: 'Radius in the chart plane',
          role: 'output',
          unit: '',
          description:
            'Euclidean magnitude of the two chart coordinates, not the radius of the sphere.'
        },
        rootLabel: {
          label: 'Real balance positions',
          role: 'intermediate',
          unit: '',
          description: 'Names every real zero of the selected perturbed velocity rule.'
        },
        classification: {
          label: 'Current phase-pattern interpretation',
          role: 'output',
          unit: '',
          description: 'Explains the equilibrium pattern in the currently selected family.'
        },
        roots: {
          label: 'Real equilibrium positions',
          role: 'output',
          unit: '',
          description: 'All real equilibrium locations for the selected perturbed velocity rule.'
        },
        potential: {
          label: 'Potential at the remembered position',
          role: 'intermediate',
          unit: '',
          description: 'The quartic potential evaluated at the selected stable equilibrium.'
        }
      },
      'gradient-flow': {
        time: {
          label: 'Elapsed time t',
          role: 'input',
          unit: 'time units',
          description:
            'The declared Elapsed time t input, under the conditions of this bounded mathematical family.'
        },
        a: {
          label: 'Horizontal return rate a',
          role: 'input',
          unit: 'per time unit',
          description:
            'The declared Horizontal return rate a input, under the conditions of this bounded mathematical family.'
        },
        b: {
          label: 'Vertical return rate b',
          role: 'input',
          unit: 'per time unit',
          description:
            'The declared Vertical return rate b input, under the conditions of this bounded mathematical family.'
        },
        output: {
          label: 'Gradient flow and falling potential result',
          role: 'output',
          unit: 'cost units',
          description:
            'Evaluate the exact exponential response of each coordinate from the fixed start (2,1), substitute it into the quadratic potential, and use the chain rule to obtain minus the squared gradient norm.'
        },
        bias: {
          label: 'Current dial control',
          role: 'intermediate',
          unit: '',
          description: 'The current control on the declared outward or returning sweep.'
        },
        currentX: {
          label: 'Selected resting position',
          role: 'output',
          unit: '',
          description: 'The numerical stable root retained by the declared preceding history.'
        },
        branch: {
          label: 'Remembered well',
          role: 'output',
          unit: '',
          description: 'Names the left or right stable branch currently retained.'
        },
        snaps: {
          label: 'Completed branch switches',
          role: 'intermediate',
          unit: '',
          description: 'Counts switches in the displayed history, not an observed switching rate.'
        },
        phase: {
          label: 'Current sweep direction',
          role: 'input',
          unit: '',
          description: 'Distinguishes the first sweep from the return through the same controls.'
        },
        x: {
          label: 'Horizontal position',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal component of the same point or exact trajectory.'
        },
        y: {
          label: 'Vertical or second position',
          role: 'intermediate',
          unit: '',
          description: 'The second component of the same point in its stated coordinate frame.'
        },
        z: {
          label: 'Sphere height coordinate',
          role: 'intermediate',
          unit: '',
          description: 'The third Cartesian component of the unit-sphere point.'
        },
        cost: {
          label: 'Current quadratic potential',
          role: 'output',
          unit: '',
          description: 'The potential evaluated at the current exact continuous-time position.'
        },
        dissipation: {
          label: 'Rate of potential change',
          role: 'intermediate',
          unit: '',
          description: 'Minus the squared gradient norm along this exact gradient-flow solution.'
        },
        gradientX: {
          label: 'Horizontal gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal derivative a x of the quadratic potential.'
        },
        gradientY: {
          label: 'Vertical gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The vertical derivative b y of the quadratic potential.'
        },
        u: {
          label: 'First chart coordinate',
          role: 'output',
          unit: '',
          description:
            'Numerical coordinate in the selected stereographic chart, absent at its own pole.'
        },
        v: {
          label: 'Second chart coordinate',
          role: 'output',
          unit: '',
          description: 'The second plane coordinate in the selected sphere chart.'
        },
        denominator: {
          label: 'Projection denominator',
          role: 'intermediate',
          unit: '',
          description: 'The selected denominator 1 minus or plus the pole-axis component.'
        },
        chartRadius: {
          label: 'Radius in the chart plane',
          role: 'output',
          unit: '',
          description:
            'Euclidean magnitude of the two chart coordinates, not the radius of the sphere.'
        },
        rootLabel: {
          label: 'Real balance positions',
          role: 'intermediate',
          unit: '',
          description: 'Names every real zero of the selected perturbed velocity rule.'
        },
        classification: {
          label: 'Current phase-pattern interpretation',
          role: 'output',
          unit: '',
          description: 'Explains the equilibrium pattern in the currently selected family.'
        },
        roots: {
          label: 'Real equilibrium positions',
          role: 'output',
          unit: '',
          description: 'All real equilibrium locations for the selected perturbed velocity rule.'
        },
        potential: {
          label: 'Potential at the remembered position',
          role: 'intermediate',
          unit: '',
          description: 'The quartic potential evaluated at the selected stable equilibrium.'
        }
      },
      'circle-manifold': {
        angle: {
          label: 'Position angle θ (degrees)',
          role: 'input',
          unit: 'degrees',
          description:
            'The declared Position angle θ (degrees) input, under the conditions of this bounded mathematical family.'
        },
        pole: {
          label: 'Projection pole',
          role: 'input',
          unit: '',
          description:
            'The declared Projection pole input, under the conditions of this bounded mathematical family.'
        },
        output: {
          label: 'A circle needs more than one chart result',
          role: 'output',
          unit: 'chart units',
          description:
            'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
        },
        bias: {
          label: 'Current dial control',
          role: 'intermediate',
          unit: '',
          description: 'The current control on the declared outward or returning sweep.'
        },
        currentX: {
          label: 'Selected resting position',
          role: 'output',
          unit: '',
          description: 'The numerical stable root retained by the declared preceding history.'
        },
        branch: {
          label: 'Remembered well',
          role: 'output',
          unit: '',
          description: 'Names the left or right stable branch currently retained.'
        },
        snaps: {
          label: 'Completed branch switches',
          role: 'intermediate',
          unit: '',
          description: 'Counts switches in the displayed history, not an observed switching rate.'
        },
        phase: {
          label: 'Current sweep direction',
          role: 'input',
          unit: '',
          description: 'Distinguishes the first sweep from the return through the same controls.'
        },
        x: {
          label: 'Horizontal position',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal component of the same point or exact trajectory.'
        },
        y: {
          label: 'Vertical or second position',
          role: 'intermediate',
          unit: '',
          description: 'The second component of the same point in its stated coordinate frame.'
        },
        z: {
          label: 'Sphere height coordinate',
          role: 'intermediate',
          unit: '',
          description: 'The third Cartesian component of the unit-sphere point.'
        },
        cost: {
          label: 'Current quadratic potential',
          role: 'output',
          unit: '',
          description: 'The potential evaluated at the current exact continuous-time position.'
        },
        dissipation: {
          label: 'Rate of potential change',
          role: 'intermediate',
          unit: '',
          description: 'Minus the squared gradient norm along this exact gradient-flow solution.'
        },
        gradientX: {
          label: 'Horizontal gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal derivative a x of the quadratic potential.'
        },
        gradientY: {
          label: 'Vertical gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The vertical derivative b y of the quadratic potential.'
        },
        u: {
          label: 'First chart coordinate',
          role: 'output',
          unit: '',
          description:
            'Numerical coordinate in the selected stereographic chart, absent at its own pole.'
        },
        v: {
          label: 'Second chart coordinate',
          role: 'output',
          unit: '',
          description: 'The second plane coordinate in the selected sphere chart.'
        },
        denominator: {
          label: 'Projection denominator',
          role: 'intermediate',
          unit: '',
          description: 'The selected denominator 1 minus or plus the pole-axis component.'
        },
        chartRadius: {
          label: 'Radius in the chart plane',
          role: 'output',
          unit: '',
          description:
            'Euclidean magnitude of the two chart coordinates, not the radius of the sphere.'
        },
        rootLabel: {
          label: 'Real balance positions',
          role: 'intermediate',
          unit: '',
          description: 'Names every real zero of the selected perturbed velocity rule.'
        },
        classification: {
          label: 'Current phase-pattern interpretation',
          role: 'output',
          unit: '',
          description: 'Explains the equilibrium pattern in the currently selected family.'
        },
        roots: {
          label: 'Real equilibrium positions',
          role: 'output',
          unit: '',
          description: 'All real equilibrium locations for the selected perturbed velocity rule.'
        },
        potential: {
          label: 'Potential at the remembered position',
          role: 'intermediate',
          unit: '',
          description: 'The quartic potential evaluated at the selected stable equilibrium.'
        }
      },
      'sphere-manifold': {
        latitude: {
          label: 'Latitude φ (degrees)',
          role: 'input',
          unit: 'degrees',
          description:
            'The declared Latitude φ (degrees) input, under the conditions of this bounded mathematical family.'
        },
        longitude: {
          label: 'Longitude λ (degrees)',
          role: 'input',
          unit: 'degrees',
          description:
            'The declared Longitude λ (degrees) input, under the conditions of this bounded mathematical family.'
        },
        pole: {
          label: 'Projection pole',
          role: 'input',
          unit: '',
          description:
            'The declared Projection pole input, under the conditions of this bounded mathematical family.'
        },
        output: {
          label: 'Local coordinates on a sphere result',
          role: 'output',
          unit: 'chart units',
          description:
            'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
        },
        bias: {
          label: 'Current dial control',
          role: 'intermediate',
          unit: '',
          description: 'The current control on the declared outward or returning sweep.'
        },
        currentX: {
          label: 'Selected resting position',
          role: 'output',
          unit: '',
          description: 'The numerical stable root retained by the declared preceding history.'
        },
        branch: {
          label: 'Remembered well',
          role: 'output',
          unit: '',
          description: 'Names the left or right stable branch currently retained.'
        },
        snaps: {
          label: 'Completed branch switches',
          role: 'intermediate',
          unit: '',
          description: 'Counts switches in the displayed history, not an observed switching rate.'
        },
        phase: {
          label: 'Current sweep direction',
          role: 'input',
          unit: '',
          description: 'Distinguishes the first sweep from the return through the same controls.'
        },
        x: {
          label: 'Horizontal position',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal component of the same point or exact trajectory.'
        },
        y: {
          label: 'Vertical or second position',
          role: 'intermediate',
          unit: '',
          description: 'The second component of the same point in its stated coordinate frame.'
        },
        z: {
          label: 'Sphere height coordinate',
          role: 'intermediate',
          unit: '',
          description: 'The third Cartesian component of the unit-sphere point.'
        },
        cost: {
          label: 'Current quadratic potential',
          role: 'output',
          unit: '',
          description: 'The potential evaluated at the current exact continuous-time position.'
        },
        dissipation: {
          label: 'Rate of potential change',
          role: 'intermediate',
          unit: '',
          description: 'Minus the squared gradient norm along this exact gradient-flow solution.'
        },
        gradientX: {
          label: 'Horizontal gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal derivative a x of the quadratic potential.'
        },
        gradientY: {
          label: 'Vertical gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The vertical derivative b y of the quadratic potential.'
        },
        u: {
          label: 'First chart coordinate',
          role: 'output',
          unit: '',
          description:
            'Numerical coordinate in the selected stereographic chart, absent at its own pole.'
        },
        v: {
          label: 'Second chart coordinate',
          role: 'output',
          unit: '',
          description: 'The second plane coordinate in the selected sphere chart.'
        },
        denominator: {
          label: 'Projection denominator',
          role: 'intermediate',
          unit: '',
          description: 'The selected denominator 1 minus or plus the pole-axis component.'
        },
        chartRadius: {
          label: 'Radius in the chart plane',
          role: 'output',
          unit: '',
          description:
            'Euclidean magnitude of the two chart coordinates, not the radius of the sphere.'
        },
        rootLabel: {
          label: 'Real balance positions',
          role: 'intermediate',
          unit: '',
          description: 'Names every real zero of the selected perturbed velocity rule.'
        },
        classification: {
          label: 'Current phase-pattern interpretation',
          role: 'output',
          unit: '',
          description: 'Explains the equilibrium pattern in the currently selected family.'
        },
        roots: {
          label: 'Real equilibrium positions',
          role: 'output',
          unit: '',
          description: 'All real equilibrium locations for the selected perturbed velocity rule.'
        },
        potential: {
          label: 'Potential at the remembered position',
          role: 'intermediate',
          unit: '',
          description: 'The quartic potential evaluated at the selected stable equilibrium.'
        }
      },
      'structural-stability': {
        perturbation: {
          label: 'Rule perturbation ε',
          role: 'input',
          unit: 'model units',
          description:
            'The declared Rule perturbation ε input, under the conditions of this bounded mathematical family.'
        },
        family: {
          label: 'Rule family',
          role: 'input',
          unit: '',
          description:
            'The declared Rule family input, under the conditions of this bounded mathematical family.'
        },
        output: {
          label: 'Perturbing a rule, not just a starting point result',
          role: 'output',
          unit: 'equilibria',
          description:
            'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
        },
        bias: {
          label: 'Current dial control',
          role: 'intermediate',
          unit: '',
          description: 'The current control on the declared outward or returning sweep.'
        },
        currentX: {
          label: 'Selected resting position',
          role: 'output',
          unit: '',
          description: 'The numerical stable root retained by the declared preceding history.'
        },
        branch: {
          label: 'Remembered well',
          role: 'output',
          unit: '',
          description: 'Names the left or right stable branch currently retained.'
        },
        snaps: {
          label: 'Completed branch switches',
          role: 'intermediate',
          unit: '',
          description: 'Counts switches in the displayed history, not an observed switching rate.'
        },
        phase: {
          label: 'Current sweep direction',
          role: 'input',
          unit: '',
          description: 'Distinguishes the first sweep from the return through the same controls.'
        },
        x: {
          label: 'Horizontal position',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal component of the same point or exact trajectory.'
        },
        y: {
          label: 'Vertical or second position',
          role: 'intermediate',
          unit: '',
          description: 'The second component of the same point in its stated coordinate frame.'
        },
        z: {
          label: 'Sphere height coordinate',
          role: 'intermediate',
          unit: '',
          description: 'The third Cartesian component of the unit-sphere point.'
        },
        cost: {
          label: 'Current quadratic potential',
          role: 'output',
          unit: '',
          description: 'The potential evaluated at the current exact continuous-time position.'
        },
        dissipation: {
          label: 'Rate of potential change',
          role: 'intermediate',
          unit: '',
          description: 'Minus the squared gradient norm along this exact gradient-flow solution.'
        },
        gradientX: {
          label: 'Horizontal gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The horizontal derivative a x of the quadratic potential.'
        },
        gradientY: {
          label: 'Vertical gradient component',
          role: 'intermediate',
          unit: '',
          description: 'The vertical derivative b y of the quadratic potential.'
        },
        u: {
          label: 'First chart coordinate',
          role: 'output',
          unit: '',
          description:
            'Numerical coordinate in the selected stereographic chart, absent at its own pole.'
        },
        v: {
          label: 'Second chart coordinate',
          role: 'output',
          unit: '',
          description: 'The second plane coordinate in the selected sphere chart.'
        },
        denominator: {
          label: 'Projection denominator',
          role: 'intermediate',
          unit: '',
          description: 'The selected denominator 1 minus or plus the pole-axis component.'
        },
        chartRadius: {
          label: 'Radius in the chart plane',
          role: 'output',
          unit: '',
          description:
            'Euclidean magnitude of the two chart coordinates, not the radius of the sphere.'
        },
        rootLabel: {
          label: 'Real balance positions',
          role: 'intermediate',
          unit: '',
          description: 'Names every real zero of the selected perturbed velocity rule.'
        },
        classification: {
          label: 'Current phase-pattern interpretation',
          role: 'output',
          unit: '',
          description: 'Explains the equilibrium pattern in the currently selected family.'
        },
        roots: {
          label: 'Real equilibrium positions',
          role: 'output',
          unit: '',
          description: 'All real equilibrium locations for the selected perturbed velocity rule.'
        },
        potential: {
          label: 'Potential at the remembered position',
          role: 'intermediate',
          unit: '',
          description: 'The quartic potential evaluated at the selected stable equilibrium.'
        }
      }
    },
    links: {
      hysteresis: {
        variableKey: 'steps',
        symbol: 'k',
        variableLabel: 'Sweep step k',
        unit: 'steps',
        effectLabel:
          'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.',
        steps: [
          {
            focus: 'reference',
            label: 'The object and the rule',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            focus: 'input',
            label: 'Selected input',
            description:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            focus: 'intermediate',
            label: 'The evaluated intermediate quantities',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          },
          {
            focus: 'output',
            label: 'Current result',
            description:
              'At each whole sweep step, solve the stationary cubic. Among its stable roots choose the one nearest the preceding selected root. Start at the unique root for b=−0.6, or b=0.6 for the reversed history.'
          }
        ]
      },
      'gradient-flow': {
        variableKey: 'time',
        symbol: 't',
        variableLabel: 'Elapsed time t',
        unit: 'time units',
        effectLabel:
          'Evaluate the exact exponential response of each coordinate from the fixed start (2,1), substitute it into the quadratic potential, and use the chain rule to obtain minus the squared gradient norm.',
        steps: [
          {
            focus: 'reference',
            label: 'The object and the rule',
            description:
              'Evaluate the exact exponential response of each coordinate from the fixed start (2,1), substitute it into the quadratic potential, and use the chain rule to obtain minus the squared gradient norm.'
          },
          {
            focus: 'input',
            label: 'Selected input',
            description:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            focus: 'intermediate',
            label: 'The evaluated intermediate quantities',
            description:
              'Evaluate the exact exponential response of each coordinate from the fixed start (2,1), substitute it into the quadratic potential, and use the chain rule to obtain minus the squared gradient norm.'
          },
          {
            focus: 'output',
            label: 'Current result',
            description:
              'Evaluate the exact exponential response of each coordinate from the fixed start (2,1), substitute it into the quadratic potential, and use the chain rule to obtain minus the squared gradient norm.'
          }
        ]
      },
      'circle-manifold': {
        variableKey: 'angle',
        symbol: 'θ',
        variableLabel: 'Position angle θ (degrees)',
        unit: 'degrees',
        effectLabel:
          'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.',
        steps: [
          {
            focus: 'reference',
            label: 'The object and the rule',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            focus: 'input',
            label: 'Selected input',
            description:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            focus: 'intermediate',
            label: 'The evaluated intermediate quantities',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          },
          {
            focus: 'output',
            label: 'Current result',
            description:
              'Compute the unit-circle point from its angle. Project from the north or south pole to the horizontal coordinate line. A chart excludes its chosen pole; the other chart covers that point.'
          }
        ]
      },
      'sphere-manifold': {
        variableKey: 'latitude',
        symbol: 'φ',
        variableLabel: 'Latitude φ (degrees)',
        unit: 'degrees',
        effectLabel:
          'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.',
        steps: [
          {
            focus: 'reference',
            label: 'The object and the rule',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            focus: 'input',
            label: 'Selected input',
            description:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            focus: 'intermediate',
            label: 'The evaluated intermediate quantities',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          },
          {
            focus: 'output',
            label: 'Current result',
            description:
              'Locate the unit-sphere point from latitude and longitude, then apply the selected stereographic chart. The primary result is the plane-coordinate radius; it is different from the fixed sphere radius one.'
          }
        ]
      },
      'structural-stability': {
        variableKey: 'perturbation',
        symbol: 'ε',
        variableLabel: 'Rule perturbation ε',
        unit: 'model units',
        effectLabel:
          'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.',
        steps: [
          {
            focus: 'reference',
            label: 'The object and the rule',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            focus: 'input',
            label: 'Selected input',
            description:
              'The input selects the current whole step or coordinate while the other declared conditions stay visible.'
          },
          {
            focus: 'intermediate',
            label: 'The evaluated intermediate quantities',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          },
          {
            focus: 'output',
            label: 'Current result',
            description:
              'Set each selected velocity rule equal to zero. Compare the number and local type of its equilibria with the zero-offset rule; the two explicit perturbation families illustrate different robustness.'
          }
        ]
      }
    }
  };
  for (const id of ['circle-manifold', 'sphere-manifold'])
    data.quantities[id].chartLabel = {
      label: 'Selected projection chart',
      role: 'input',
      unit: '',
      description:
        'Names the chosen north or south stereographic chart; a different chart gives coordinates for the same object point.'
    };
  const flow = data.stories.find(story => story.slug === 'gradient-flow');
  data.links['gradient-flow'] = {
    ...data.links['gradient-flow'],
    effectLabel: flow.summary,
    steps: flow.steps.map(step => ({
      focus: step.focus,
      label: step.focusLabel,
      description: step.focusDescription
    }))
  };
  const flowQuantities = data.quantities['gradient-flow'];
  flowQuantities.initialCost = {
    label: 'Starting quadratic cost',
    role: 'reference',
    unit: 'cost units',
    description:
      'Evaluate the selected quadratic at the fixed initial errors (2,1); changing either return rate also changes this starting cost.'
  };
  for (const key of ['x', 'y'])
    flowQuantities[key] = { ...flowQuantities[key], unit: 'normalized settings' };
  for (const key of ['cost', 'output'])
    flowQuantities[key] = { ...flowQuantities[key], unit: 'cost units' };
  flowQuantities.dissipation = { ...flowQuantities.dissipation, unit: 'cost units per time unit' };
  for (const key of ['gradientX', 'gradientY'])
    flowQuantities[key] = { ...flowQuantities[key], unit: 'normalized settings per time unit' };
  for (const [key, label] of [
    ['velocityX', 'Horizontal correction velocity'],
    ['velocityY', 'Vertical correction velocity']
  ])
    flowQuantities[key] = {
      label,
      role: 'intermediate',
      unit: 'normalized settings per time unit',
      description:
        'The negative of the matching gradient component gives this exact continuous correction velocity.'
    };
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  freeze(data);
  return Object.freeze({
    all: () => data.stories.slice(),
    forSlug: s => data.stories.find(x => x.slug === s) || null,
    find: id => data.stories.find(x => x.id === id) || null,
    quantityFor: (s, k) =>
      Object.hasOwn(data.quantities, s) && Object.hasOwn(data.quantities[s], k)
        ? data.quantities[s][k]
        : null,
    linksFor: s => (Object.hasOwn(data.links, s) ? data.links[s] : null)
  });
});
