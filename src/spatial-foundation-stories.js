/* Original authored data; no clocks, storage or page state. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasSpatialFoundationStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    stories: [
      {
        id: 'story:spatial-cross-product:connected',
        slug: 'spatial-cross-product',
        scene: 'spatial-cross-product-scene',
        unit: 'm²',
        title: 'How does a spatial panel acquire a normal direction?',
        eyebrow: 'A constructed geometry and mechanics model',
        presentation: {
          compact: true,
          controlHint:
            'Use one control per quantity. Follow its text, formula and exact marked vector or component.'
        },
        summary:
          'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area.',
        context:
          'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.',
        question: 'How does a spatial panel acquire a normal direction?',
        variables: [
          {
            key: 'vz',
            label: 'Second edge, z component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_z'
          },
          {
            key: 'ux',
            label: 'First edge, x component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_x'
          },
          {
            key: 'uy',
            label: 'First edge, y component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_y'
          },
          {
            key: 'uz',
            label: 'First edge, z component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_z'
          },
          {
            key: 'vx',
            label: 'Second edge, x component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_x'
          },
          {
            key: 'vy',
            label: 'Second edge, y component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_y'
          }
        ],
        parameters: {
          ux: 2,
          uy: 1,
          uz: 1,
          vx: 1,
          vy: 2,
          vz: -1
        },
        goal: { kind: 'exploration' },
        conclusion:
          'The cross product has length equal to the parallelogram area. For nonparallel edges it points perpendicular to both, and reversing their order reverses the normal.',
        conclusionTemplate:
          'The normal is ({{nx}}, {{ny}}, {{nz}}). Its length gives the parallelogram area, so the triangle covers {{triangleArea}} m². Parallel edges give no unique normal.',
        timeline: {
          key: 'vz',
          from: -2,
          to: 2,
          durationMs: 18000
        },
        steps: [
          {
            id: '1',
            from: 0.0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the stated frame',
            body: 'Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.',
            formula: 'n = u × v; A = ‖n‖',
            focusLabel: 'Keep the stated frame',
            focusDescription:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            id: '2',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Set the second edge height',
            body: 'Change Second edge, z component and follow its actual mark.',
            formula: 'v_z = {{vz}} m',
            focusLabel: 'Set the second edge height',
            focusDescription:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            id: '3',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Build the normal',
            body: 'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area.',
            formula: 'n = ({{nx}}, {{ny}}, {{nz}}) m²',
            focusLabel: 'Build the normal',
            focusDescription:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            id: '4',
            from: 0.75,
            to: 1.0,
            focus: 'output',
            title: 'Read the area',
            body: 'The ordered edges give a perpendicular normal when they span a panel. Half the parallelogram area gives the triangular panel area.',
            formula: 'A = {{area}} m²; triangle = {{triangleArea}} m²',
            focusLabel: 'Read the area',
            focusDescription:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Set the second edge height',
            template: 'v_z = {{vz}} m',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            role: 'intermediate',
            label: 'Build the normal',
            template: 'n = ({{nx}}, {{ny}}, {{nz}}) m²',
            description:
              'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area.'
          },
          {
            role: 'output',
            label: 'Read the area',
            template: 'A = {{area}} m²; triangle = {{triangleArea}} m²',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          }
        ]
      },
      {
        id: 'story:scalar-triple-product:connected',
        slug: 'scalar-triple-product',
        scene: 'scalar-triple-product-scene',
        unit: 'm³',
        title: 'Why can a slanted storage frame keep the same volume?',
        eyebrow: 'A leaning storage frame · volume and orientation',
        presentation: {
          stage: 'spatial',
          controlHint:
            'Change a dimension or shear. Follow the highlighted term into the base, height and enclosed solid. The viewing angle changes the picture only.'
        },
        summary:
          'Follow the base area and signed height into one oriented volume; then separate the sign from physical capacity.',
        context:
          'A storage frame has floor edges u=(a,0,0) and v=(s,b,0) metres. Its third edge w=(1,0.5,h) leans by fixed horizontal amounts and rises by signed height h. The sides can slant without changing the perpendicular base dimensions. Use the signed triple product to track orientation, and its absolute value to measure enclosed volume.',
        question: 'Which changes alter capacity, and which only lean the frame?',
        variables: [
          {
            key: 'height',
            label: 'Signed third-edge height h',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'h'
          },
          {
            key: 'length',
            label: 'First edge length a',
            unit: 'm',
            min: 0,
            max: 3,
            step: 0.05,
            symbol: 'a'
          },
          {
            key: 'width',
            label: 'Second perpendicular extent b',
            unit: 'm',
            min: 0,
            max: 3,
            step: 0.05,
            symbol: 'b'
          },
          {
            key: 'shear',
            label: 'Second-edge shear s',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 's'
          }
        ],
        parameters: {
          length: 2,
          width: 3,
          height: 1,
          shear: 1
        },
        goal: { kind: 'exploration' },
        timeline: {
          key: 'height',
          from: -2,
          to: 2,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Lay out the two floor edges',
            focusLabel: 'The cyan and violet edges span the actual base',
            focusDescription:
              'The first edge follows x. Shear shifts the second edge sideways while its perpendicular width remains b. Their parallelogram has base area a times b.',
            body: 'Length a={{length}} m, width b={{width}} m and shear s={{shear}} m give base area {{baseArea}} m². Height h={{height}} m is a separate dimension.',
            formula: 'u=(a,0,0); v=(s,b,0); B=ab={{baseArea}} m²'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Move the top above or below the base',
            focusLabel: 'Signed height moves the same translated top face',
            focusDescription:
              'The third edge leans by one metre in x and half a metre in y. Its signed vertical component h, not the length of the leaning edge, is the perpendicular height.',
            body: 'Choose height h={{height}} m. The third edge is (1,0.5,{{height}}) m. Length {{length}} m and width {{width}} m stay visible in the base.',
            formula: 'w=(1,0.5,h); signed height={{height}} m'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Carry the cross product into the dot product',
            focusLabel: 'The calculation uses v cross w before dotting with u',
            focusDescription:
              'The violet outline identifies the side face spanned by v and w. Its cross-product x component is b times h. Since u has only an x component, only that component contributes to this dot product; this is distinct from the normal to the base.',
            body: 'At h={{height}}, v×w=({{nx}},{{ny}},{{nz}}) m². Dot with u=({{length}},0,0) m to obtain {{output}} m³.',
            formula: 'T=u·(v×w)={{length}}×{{nx}}={{output}} m³'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Read capacity separately from orientation',
            focusLabel: 'The signed result and nonnegative volume answer different questions',
            focusDescription:
              'The sign is the orientation of the ordered edges. Enclosed volume is its absolute value. A zero height or zero base dimension collapses the solid; shear can change its shape without changing either reading.',
            body: 'With h={{height}}, the signed product is {{output}} m³ and enclosed volume is {{volume}} m³. Changing shear {{shear}} changes the lean, while a={{length}} and b={{width}} set the base area.',
            formula: 'T=abh={{output}} m³; V=|T|={{volume}} m³'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose base dimensions and signed height',
            template: 'a={{length}} m; b={{width}} m; s={{shear}} m; h={{height}} m',
            description:
              'Only perpendicular base extents and signed height enter the volume product; shear changes the actual frame shape.'
          },
          {
            role: 'intermediate',
            label: 'Follow the required cross product',
            template: 'v×w=({{nx}},{{ny}},{{nz}}) m²; B={{baseArea}} m²',
            description:
              'These are the components of v cross w, not the normal to the floor base u cross v.'
          },
          {
            role: 'output',
            label: 'Separate orientation and capacity',
            template: 'T={{length}}×{{nx}}={{output}} m³; V={{volume}} m³',
            description:
              'The sign belongs to the ordered triple. Capacity is nonnegative; collapsed dimensions give zero.'
          }
        ],
        assumptions: [
          'This is an ideal geometric storage frame, with straight edges in one right-handed orthonormal metre frame. No material strength or usable storage allowance is modeled.',
          'The first two edges span a horizontal base. Their perpendicular extents are a and b, while shear s changes the base shape.',
          'The third edge has fixed horizontal components (1,0.5) metres and signed vertical component h. Physical volume uses the absolute triple product.',
          'A zero height, length or width makes a degenerate frame with zero enclosed volume.'
        ],
        sourceRefs: ['source:spatial-foundations:cross'],
        conclusion:
          'The base area is ab and the signed perpendicular height is h, so the oriented volume is abh. Reversing height reverses orientation without changing capacity; shear alone changes the lean.',
        conclusionTemplate:
          'At h={{height}} m, base area {{baseArea}} m² gives signed product {{output}} m³ and nonnegative volume {{volume}} m³.'
      },
      {
        id: 'story:coordinate-transformation:connected',
        slug: 'coordinate-transformation',
        scene: 'coordinate-transformation-scene',
        unit: 'm',
        title: 'How can the same displacement have different coordinates?',
        eyebrow: 'A constructed geometry and mechanics model',
        presentation: {
          compact: true,
          controlHint:
            'Use one control per quantity. Follow its text, formula and exact marked vector or component.'
        },
        summary:
          'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation.',
        context:
          'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.',
        question: 'How can the same displacement have different coordinates?',
        variables: [
          {
            key: 'angle',
            label: 'Frame angle θ',
            unit: 'deg',
            min: -180,
            max: 180,
            step: 1,
            symbol: 'θ'
          },
          {
            key: 'x',
            label: 'Fixed world x component',
            unit: 'm',
            min: -3,
            max: 3,
            step: 0.05,
            symbol: 'x'
          },
          {
            key: 'y',
            label: 'Fixed world y component',
            unit: 'm',
            min: -3,
            max: 3,
            step: 0.05,
            symbol: 'y'
          }
        ],
        parameters: {
          x: 2,
          y: 1,
          angle: 30
        },
        goal: { kind: 'exploration' },
        conclusion:
          'Rotating the axes changes how the coordinates are read. The world vector and its length stay fixed.',
        conclusionTemplate:
          'The rotated frame reads ({{first}}, {{second}}) m. Turning the axes leaves the displacement and its length of {{norm}} m unchanged.',
        timeline: {
          key: 'angle',
          from: -180,
          to: 180,
          durationMs: 18000
        },
        steps: [
          {
            id: '1',
            from: 0.0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the stated frame',
            body: 'A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.',
            formula: 'x′ = x cosθ + y sinθ; y′ = −x sinθ + y cosθ',
            focusLabel: 'Keep the stated frame',
            focusDescription:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            id: '2',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Turn the measuring frame',
            body: 'Change Frame angle θ and follow its actual mark.',
            formula: 'θ = {{angle}} degrees',
            focusLabel: 'Turn the measuring frame',
            focusDescription:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            id: '3',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Resolve the fixed displacement',
            body: 'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation.',
            formula: 'x′ = {{first}} m; y′ = {{second}} m',
            focusLabel: 'Resolve the fixed displacement',
            focusDescription:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            id: '4',
            from: 0.75,
            to: 1.0,
            focus: 'output',
            title: 'Check the unchanged length',
            body: 'Turning the axes changes the readings of a nonzero vector while the gold world arrow stays fixed.',
            formula: 'length = {{norm}} m',
            focusLabel: 'Check the unchanged length',
            focusDescription:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Turn the measuring frame',
            template: 'θ = {{angle}} degrees',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            role: 'intermediate',
            label: 'Resolve the fixed displacement',
            template: 'x′ = {{first}} m; y′ = {{second}} m',
            description:
              'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation.'
          },
          {
            role: 'output',
            label: 'Check the unchanged length',
            template: 'length = {{norm}} m',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          }
        ]
      },
      {
        id: 'story:vector-projection:connected',
        slug: 'vector-projection',
        scene: 'vector-projection-scene',
        unit: 'm',
        title: 'How much of a survey displacement follows the guide direction?',
        eyebrow: 'A survey displacement · along-guide and sideways travel',
        presentation: {
          stage: 'spatial',
          controlHint:
            'Change the displacement or guide. Follow the guide component and the residual that completes the same vector. The viewing angle changes the picture only.'
        },
        summary:
          'Resolve one displacement along a chosen guide, then keep the perpendicular remainder visible.',
        context:
          'A surveyor records a three-dimensional displacement u in metres, using perpendicular coordinate axes. A second nonzero vector v sets a guide direction. How much of the displacement follows that guide, and what remains sideways to it? Normalize the guide, take a signed component, and draw the parallel vector plus the residual that reconstructs u.',
        question: 'Which part follows the guide, and which part is perpendicular to it?',
        variables: [
          {
            key: 'ux',
            label: 'Measured displacement, x component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_x'
          },
          {
            key: 'uy',
            label: 'Measured displacement, y component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_y'
          },
          {
            key: 'uz',
            label: 'Measured displacement, z component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'u_z'
          },
          {
            key: 'vx',
            label: 'Reference direction, x component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_x'
          },
          {
            key: 'vy',
            label: 'Reference direction, y component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_y'
          },
          {
            key: 'vz',
            label: 'Reference direction, z component',
            unit: 'm',
            min: -2,
            max: 2,
            step: 0.05,
            symbol: 'v_z'
          }
        ],
        parameters: {
          ux: 2,
          uy: 1,
          uz: 1,
          vx: 1,
          vy: 1,
          vz: 0
        },
        goal: { kind: 'exploration' },
        timeline: {
          key: 'ux',
          from: -2,
          to: 2,
          durationMs: 18000
        },
        steps: [
          {
            id: 'reference',
            from: 0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the displacement and guide separate',
            focusLabel: 'The two input arrows have different jobs',
            focusDescription:
              'The displacement is the vector being resolved. The guide supplies an orientation; its length is removed by normalization before computing the signed scalar component.',
            body: 'Displacement u=({{ux}},{{uy}},{{uz}}) m uses guide v=({{vx}},{{vy}},{{vz}}) m. The guide length is {{referenceNorm}} m.',
            formula: 'u=({{ux}},{{uy}},{{uz}}) m; v=({{vx}},{{vy}},{{vz}}) m'
          },
          {
            id: 'input',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Normalize the current guide',
            focusLabel: 'One direction weights all three displacement components',
            focusDescription:
              'Dividing by the nonzero guide length produces a unit direction. Rescaling a guide by a positive number preserves that direction; a zero guide has no direction to normalize.',
            body: 'For first displacement component {{ux}} m, the chosen guide gives unit direction ({{unitX}},{{unitY}},{{unitZ}}). Its length has been separated from its orientation.',
            formula: 'v̂=v/|v|=({{unitX}},{{unitY}},{{unitZ}})'
          },
          {
            id: 'calculate',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Turn the signed component into a vector',
            focusLabel: 'The mint parallel arrow lies on the guide line',
            focusDescription:
              'The dot product gives a signed length along the unit guide. Multiplying that scalar by the same unit guide produces the three-dimensional projection vector.',
            body: 'With first displacement component {{ux}} m, the signed along-guide component is {{parallel}} m. The parallel vector is p=({{px}},{{py}},{{pz}}) m.',
            formula: 'c=u·v̂={{parallel}} m; p=cv̂=({{px}},{{py}},{{pz}}) m'
          },
          {
            id: 'solve',
            from: 0.75,
            to: 1,
            focus: 'output',
            title: 'Complete the original displacement',
            focusLabel: 'The gold residual runs from the projection tip to the original tip',
            focusDescription:
              'Subtracting the projection leaves a vector orthogonal to the guide. The projection and this residual add back to the original displacement. The right-angle mark describes a world-space relationship, even when projection makes it appear oblique on the screen.',
            body: 'For first displacement component {{ux}}, the residual is ({{rx}},{{ry}},{{rz}}) m, with length {{residualNorm}} m. It completes u together with p; the signed guide component remains {{output}} m.',
            formula: 'r=u−p=({{rx}},{{ry}},{{rz}}) m; u=p+r; r·v=0'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose one displacement and a nonzero guide',
            template: 'u=({{ux}},{{uy}},{{uz}}) m; v=({{vx}},{{vy}},{{vz}}) m',
            description:
              'All components use the same orthonormal metre frame. The guide must be nonzero to define a direction.'
          },
          {
            role: 'intermediate',
            label: 'Normalize, then resolve along the guide',
            template: '|v|={{referenceNorm}} m; c={{parallel}} m; p=({{px}},{{py}},{{pz}}) m',
            description:
              'The signed scalar component is a length; the projection is a vector in the same coordinate frame.'
          },
          {
            role: 'output',
            label: 'Check the perpendicular remainder',
            template: 'r=({{rx}},{{ry}},{{rz}}) m; |r|={{residualNorm}} m; c={{output}} m',
            description:
              'The residual completes the original vector and is perpendicular to the guide. The zero-guide state has no defined component or projection.'
          }
        ],
        assumptions: [
          'The vectors are constructed survey-displacement examples in one right-handed orthonormal metre frame; no measurement uncertainty or navigation recommendation is modeled.',
          'The guide must be nonzero. Selecting (0,0,0) deliberately gives an undefined direction and removes the projection geometry.',
          'The signed scalar component differs from the projection vector and from the nonnegative residual length.',
          'Positive rescaling of the guide preserves the projection. Reversing it changes the signed scalar component, while preserving the projection vector. The screen view can foreshorten true right angles.'
        ],
        sourceRefs: ['source:spatial-foundations:dot'],
        conclusion:
          'The guide gives a unit direction. Its signed component determines the parallel vector, and subtracting that vector leaves the orthogonal residual. Adding the two parts reconstructs the original displacement.',
        conclusionTemplate:
          'The signed component is {{parallel}} m, the projection is ({{px}},{{py}},{{pz}}) m, and the residual length is {{residualNorm}} m. A zero guide has no defined projection.'
      },
      {
        id: 'story:angular-velocity:connected',
        slug: 'angular-velocity',
        scene: 'angular-velocity-scene',
        unit: 'm/s',
        title: 'Why can a rim point keep its speed while changing velocity?',
        eyebrow: 'A constructed geometry and mechanics model',
        presentation: {
          compact: true,
          controlHint:
            'Use one control per quantity. Follow its text, formula and exact marked vector or component.'
        },
        summary:
          'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r.',
        context:
          'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.',
        question: 'Why can a rim point keep its speed while changing velocity?',
        variables: [
          {
            key: 'time',
            label: 'Elapsed time t',
            unit: 's',
            min: 0,
            max: 3,
            step: 0.02,
            symbol: 't'
          },
          {
            key: 'radius',
            label: 'Rim radius r',
            unit: 'm',
            min: 0,
            max: 2,
            step: 0.05,
            symbol: 'r'
          },
          {
            key: 'omega',
            label: 'Signed angular velocity ω',
            unit: 'rad/s',
            min: -4,
            max: 4,
            step: 0.05,
            symbol: 'ω'
          }
        ],
        parameters: {
          time: 1,
          radius: 1,
          omega: 1.5
        },
        goal: { kind: 'exploration' },
        conclusion:
          'At fixed radius and angular velocity, the speed stays constant as the tangent turns. A stationary point has zero speed.',
        conclusionTemplate:
          'The tangent velocity is ({{velocityX}}, {{velocityY}}) m/s. Its direction turns with the wheel while its length stays at {{output}} m/s. At rest the speed is zero.',
        timeline: {
          key: 'time',
          from: 0,
          to: 3,
          durationMs: 18000
        },
        steps: [
          {
            id: '1',
            from: 0.0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the stated frame',
            body: 'A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.',
            formula: 'θ = ωt; v = ω × r; speed = |ω|r',
            focusLabel: 'Keep the stated frame',
            focusDescription:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            id: '2',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Choose the elapsed time',
            body: 'Change Elapsed time t and follow its actual mark.',
            formula: 't = {{time}} s',
            focusLabel: 'Choose the elapsed time',
            focusDescription:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            id: '3',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Accumulate the signed angle',
            body: 'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r.',
            formula: 'θ = {{angle}} rad',
            focusLabel: 'Accumulate the signed angle',
            focusDescription:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            id: '4',
            from: 0.75,
            to: 1.0,
            focus: 'output',
            title: 'Read tangent and speed',
            body: 'The angle is {{angle}} rad and the speed is {{output}} m/s.',
            formula: 'velocity = ({{velocityX}}, {{velocityY}}) m/s; speed = {{output}} m/s',
            focusLabel: 'Read tangent and speed',
            focusDescription:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose the elapsed time',
            template: 't = {{time}} s',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            role: 'intermediate',
            label: 'Accumulate the signed angle',
            template: 'θ = {{angle}} rad',
            description:
              'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r.'
          },
          {
            role: 'output',
            label: 'Read tangent and speed',
            template: 'velocity = ({{velocityX}}, {{velocityY}}) m/s; speed = {{output}} m/s',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          }
        ]
      },
      {
        id: 'story:linear-momentum:connected',
        slug: 'linear-momentum',
        scene: 'linear-momentum-scene',
        unit: 'kg·m/s',
        title: 'What changes when the same cart velocity belongs to a heavier cart?',
        eyebrow: 'A constructed geometry and mechanics model',
        presentation: {
          playLabel: 'Increase the cart mass',
          compact: true,
          controlHint:
            'Use one control per quantity. Follow its text, formula and exact marked vector or component.'
        },
        summary:
          'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude.',
        context:
          'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.',
        question: 'What changes when the same cart velocity belongs to a heavier cart?',
        variables: [
          {
            key: 'mass',
            label: 'Cart mass m',
            unit: 'kg',
            min: 0.5,
            max: 5,
            step: 0.05,
            symbol: 'm'
          },
          {
            key: 'vx',
            label: 'Velocity x component',
            unit: 'm/s',
            min: -3,
            max: 3,
            step: 0.05,
            symbol: 'v_x'
          },
          {
            key: 'vy',
            label: 'Velocity y component',
            unit: 'm/s',
            min: -3,
            max: 3,
            step: 0.05,
            symbol: 'v_y'
          }
        ],
        parameters: {
          mass: 2,
          vx: 1,
          vy: 1
        },
        goal: { kind: 'exploration' },
        conclusion:
          'At fixed velocity, doubling the mass doubles both momentum components. A cart at rest has zero momentum for any mass.',
        timeline: {
          key: 'mass',
          from: 2,
          to: 4,
          durationMs: 18000
        },
        steps: [
          {
            id: '1',
            from: 0.0,
            to: 0.25,
            focus: 'reference',
            title: 'Keep the stated frame',
            body: 'A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.',
            formula: 'p = m v; |p| = m|v|',
            focusLabel: 'Keep the stated frame',
            focusDescription:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            id: '2',
            from: 0.25,
            to: 0.5,
            focus: 'input',
            title: 'Load the cart',
            body: 'At {{mass}} kg the violet disk shows the load. Keep the cyan velocity arrow fixed and watch the gold momentum arrow.',
            formula: 'm = {{mass}} kg',
            focusLabel: 'Load the cart',
            focusDescription:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            id: '3',
            from: 0.5,
            to: 0.75,
            focus: 'intermediate',
            title: 'Scale both components by mass',
            body: 'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude.',
            formula: 'momentum = ({{px}}, {{py}}) kg·m/s',
            focusLabel: 'Scale both components by mass',
            focusDescription:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            id: '4',
            from: 0.75,
            to: 1.0,
            focus: 'output',
            title: 'Read the magnitude',
            body: 'The momentum pair is ({{px}}, {{py}}) kg·m/s.',
            formula: 'momentum magnitude = {{output}} kg·m/s',
            focusLabel: 'Read the magnitude',
            focusDescription:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Load the cart',
            template: 'm = {{mass}} kg',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            role: 'intermediate',
            label: 'Scale both components by mass',
            template: 'momentum = ({{px}}, {{py}}) kg·m/s',
            description:
              'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude.'
          },
          {
            role: 'output',
            label: 'Read the magnitude',
            template: 'momentum magnitude = {{output}} kg·m/s',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          }
        ]
      }
    ],
    quantities: {
      'spatial-cross-product': {
        ux: {
          label: 'First edge, x component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        vx: {
          label: 'Second edge, x component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        vz: {
          label: 'Second edge, z component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        nz: {
          label: 'Normal vertical area component',
          role: 'intermediate',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        uy: {
          label: 'First edge, y component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        area: {
          label: 'Parallelogram area',
          role: 'intermediate',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        triangleArea: {
          label: 'Support triangle area',
          role: 'intermediate',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        ny: {
          label: 'Normal depth area component',
          role: 'intermediate',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        uz: {
          label: 'First edge, z component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        vy: {
          label: 'Second edge, y component',
          role: 'input',
          unit: 'm',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        nx: {
          label: 'Normal horizontal area component',
          role: 'intermediate',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        },
        output: {
          label: 'Parallelogram area',
          role: 'output',
          unit: 'm²',
          description:
            'Form each signed two-component determinant in the stated right-handed frame, then take the Euclidean norm for area. Two freely chosen edge vectors in a fixed right-handed orthonormal three-dimensional frame describe a triangular support panel.'
        }
      },
      'scalar-triple-product': {
        baseArea: {
          label: 'Perpendicular base area',
          role: 'intermediate',
          unit: 'm²',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        shear: {
          label: 'Second-edge shear s',
          role: 'input',
          unit: 'm',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        volume: {
          label: 'Nonnegative geometric volume',
          role: 'intermediate',
          unit: 'm³',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        height: {
          label: 'Signed third-edge height h',
          role: 'input',
          unit: 'm',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        length: {
          label: 'First edge length a',
          role: 'input',
          unit: 'm',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        output: {
          label: 'Signed triple product',
          role: 'output',
          unit: 'm³',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        },
        width: {
          label: 'Second perpendicular extent b',
          role: 'input',
          unit: 'm',
          description:
            'For u=(a,0,0), v=(s,b,0) and w=(1,0.5,h), form v cross w and dot with u; the signed result is a b h. A constructed storage frame has edges u=(a,0,0), v=(s,b,0) and w=(1,0.5,h) metres. Changing shear slants it without changing its perpendicular dimensions.'
        }
      },
      'coordinate-transformation': {
        x: {
          label: 'Fixed world x component',
          role: 'input',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        first: {
          label: 'First rotated-frame component',
          role: 'intermediate',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        angle: {
          label: 'Frame angle θ',
          role: 'input',
          unit: 'deg',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        y: {
          label: 'Fixed world y component',
          role: 'input',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        norm: {
          label: 'Unchanged displacement length',
          role: 'intermediate',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        output: {
          label: 'First rotated-frame component',
          role: 'output',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        },
        second: {
          label: 'Second rotated-frame component',
          role: 'intermediate',
          unit: 'm',
          description:
            'Resolve the fixed world vector onto the two rotated unit directions. The coordinate pair uses the inverse, or transpose, of the orthonormal frame rotation. A floor marker has a fixed world displacement. Turn the measuring frame counterclockwise while leaving the marker and physical vector fixed.'
        }
      },
      'vector-projection': {
        ux: {
          label: 'Measured displacement, x component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        vx: {
          label: 'Reference direction, x component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        residualNorm: {
          label: 'Perpendicular residual length',
          role: 'intermediate',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        vz: {
          label: 'Reference direction, z component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        uy: {
          label: 'Measured displacement, y component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        unitX: {
          label: 'Unit-guide horizontal component',
          role: 'intermediate',
          unit: '1',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        unitY: {
          label: 'Unit-guide depth component',
          role: 'intermediate',
          unit: '1',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        uz: {
          label: 'Measured displacement, z component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        vy: {
          label: 'Reference direction, y component',
          role: 'input',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        output: {
          label: 'Signed scalar component',
          role: 'output',
          unit: 'm',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        },
        unitZ: {
          label: 'Unit-guide vertical component',
          role: 'intermediate',
          unit: '1',
          description:
            'Normalize the nonzero reference direction with a scaled norm, take the dot product with that unit direction, and multiply back by the unit direction. Subtract to obtain the orthogonal residual. A survey displacement is resolved along a chosen nonzero reference direction. Keep the parallel part separate from the perpendicular residual.'
        }
      },
      'angular-velocity': {
        angle: {
          label: 'Accumulated or frame angle',
          role: 'intermediate',
          unit: 'rad',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        velocityX: {
          label: 'Horizontal tangent velocity',
          role: 'intermediate',
          unit: 'm/s',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        omega: {
          label: 'Signed angular velocity ω',
          role: 'input',
          unit: 'rad/s',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        radius: {
          label: 'Rim radius r',
          role: 'input',
          unit: 'm',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        velocityY: {
          label: 'Vertical tangent velocity',
          role: 'intermediate',
          unit: 'm/s',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        time: {
          label: 'Elapsed time t',
          role: 'input',
          unit: 's',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        },
        output: {
          label: 'Rim speed',
          role: 'output',
          unit: 'm/s',
          description:
            'Use the radian angle ωt for the circular position. Differentiate to obtain the tangent components (−rω sin(ωt),rω cos(ωt)); their norm is |ω|r. A marked point turns with constant angular velocity on an ideal wheel about the positive z axis. Positive angular velocity is counterclockwise in the displayed plane.'
        }
      },
      'linear-momentum': {
        vx: {
          label: 'Velocity x component',
          role: 'input',
          unit: 'm/s',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        },
        px: {
          label: 'Horizontal momentum component',
          role: 'intermediate',
          unit: 'kg·m/s',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        },
        mass: {
          label: 'Cart mass m',
          role: 'input',
          unit: 'kg',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        },
        py: {
          label: 'Vertical momentum component',
          role: 'intermediate',
          unit: 'kg·m/s',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        },
        vy: {
          label: 'Velocity y component',
          role: 'input',
          unit: 'm/s',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        },
        output: {
          label: 'Momentum magnitude',
          role: 'output',
          unit: 'kg·m/s',
          description:
            'Multiply each velocity component by the positive mass in the same frame. The Euclidean norm of the momentum pair is its nonnegative magnitude. A cart of stated positive mass has a measured planar velocity. Resolve its momentum in the same frame; changing mass changes momentum without changing the stated velocity.'
        }
      }
    },
    links: {
      'spatial-cross-product': {
        variableKey: 'vz',
        symbol: 'v_z',
        variableLabel: 'Second edge, z component',
        unit: 'm',
        effectLabel:
          'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            focus: 'input',
            label: 'Set the second edge height',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            focus: 'intermediate',
            label: 'Build the normal',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          },
          {
            focus: 'output',
            label: 'Read the area',
            description:
              'Two rods form the edges of a triangular support panel. Their ends can move in all three coordinate directions. Follow the ordered cross product: its components describe the normal, and its magnitude gives the area of the corresponding parallelogram. The triangle uses half that area.'
          }
        ]
      },
      'scalar-triple-product': {
        variableKey: 'height',
        symbol: 'h',
        variableLabel: 'Signed third-edge height h',
        unit: 'm',
        effectLabel:
          'A storage frame has one edge along the floor, a second floor edge that can shear sideways, and a third edge leaning upward or downward. Follow the cross product of two edges into its dot product with the remaining edge. The sign records orientation; the physical volume takes absolute value.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'A storage frame has one edge along the floor, a second floor edge that can shear sideways, and a third edge leaning upward or downward. Follow the cross product of two edges into its dot product with the remaining edge. The sign records orientation; the physical volume takes absolute value.'
          },
          {
            focus: 'input',
            label: 'Set the signed height',
            description:
              'A storage frame has one edge along the floor, a second floor edge that can shear sideways, and a third edge leaning upward or downward. Follow the cross product of two edges into its dot product with the remaining edge. The sign records orientation; the physical volume takes absolute value.'
          },
          {
            focus: 'intermediate',
            label: 'Measure the perpendicular base',
            description:
              'A storage frame has one edge along the floor, a second floor edge that can shear sideways, and a third edge leaning upward or downward. Follow the cross product of two edges into its dot product with the remaining edge. The sign records orientation; the physical volume takes absolute value.'
          },
          {
            focus: 'output',
            label: 'Keep orientation and size separate',
            description:
              'A storage frame has one edge along the floor, a second floor edge that can shear sideways, and a third edge leaning upward or downward. Follow the cross product of two edges into its dot product with the remaining edge. The sign records orientation; the physical volume takes absolute value.'
          }
        ]
      },
      'coordinate-transformation': {
        variableKey: 'angle',
        symbol: 'θ',
        variableLabel: 'Frame angle θ',
        unit: 'deg',
        effectLabel:
          'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            focus: 'input',
            label: 'Turn the measuring frame',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            focus: 'intermediate',
            label: 'Resolve the fixed displacement',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          },
          {
            focus: 'output',
            label: 'Check the unchanged length',
            description:
              'A surveyor marks one fixed displacement on the floor. A second surveyor turns the measuring frame, rather than moving the marker. Follow the gold arrow while the cyan and violet basis directions turn; the coordinate readings change even though the physical displacement stays put.'
          }
        ]
      },
      'vector-projection': {
        variableKey: 'ux',
        symbol: 'u_x',
        variableLabel: 'Measured displacement, x component',
        unit: 'm',
        effectLabel:
          'A survey displacement has three components. A guide direction tells us which part counts as along-guide travel. Normalize that direction, take the signed component, then compare the parallel arrow with the perpendicular residual that completes the displacement.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'A survey displacement has three components. A guide direction tells us which part counts as along-guide travel. Normalize that direction, take the signed component, then compare the parallel arrow with the perpendicular residual that completes the displacement.'
          },
          {
            focus: 'input',
            label: 'Choose a displacement component',
            description:
              'A survey displacement has three components. A guide direction tells us which part counts as along-guide travel. Normalize that direction, take the signed component, then compare the parallel arrow with the perpendicular residual that completes the displacement.'
          },
          {
            focus: 'intermediate',
            label: 'Use a unit guide direction',
            description:
              'A survey displacement has three components. A guide direction tells us which part counts as along-guide travel. Normalize that direction, take the signed component, then compare the parallel arrow with the perpendicular residual that completes the displacement.'
          },
          {
            focus: 'output',
            label: 'Separate parallel and perpendicular parts',
            description:
              'A survey displacement has three components. A guide direction tells us which part counts as along-guide travel. Normalize that direction, take the signed component, then compare the parallel arrow with the perpendicular residual that completes the displacement.'
          }
        ]
      },
      'angular-velocity': {
        variableKey: 'time',
        symbol: 't',
        variableLabel: 'Elapsed time t',
        unit: 's',
        effectLabel:
          'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            focus: 'input',
            label: 'Choose the elapsed time',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            focus: 'intermediate',
            label: 'Accumulate the signed angle',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          },
          {
            focus: 'output',
            label: 'Read tangent and speed',
            description:
              'A marked point turns on a wheel at constant signed angular velocity. Follow elapsed time into its angle, then into its position and tangent velocity. The cyan tangent changes direction as the point moves; the rim speed keeps the same magnitude while radius and rate stay fixed.'
          }
        ]
      },
      'linear-momentum': {
        variableKey: 'mass',
        symbol: 'm',
        variableLabel: 'Cart mass m',
        unit: 'kg',
        effectLabel:
          'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.',
        steps: [
          {
            focus: 'reference',
            label: 'Keep the stated frame',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            focus: 'input',
            label: 'Load the cart',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            focus: 'intermediate',
            label: 'Scale both components by mass',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          },
          {
            focus: 'output',
            label: 'Read the magnitude',
            description:
              'A warehouse cart has a stated mass and planar velocity. Keep the velocity fixed while changing its mass, then change direction without changing speed. For a moving cart, the momentum arrow follows velocity and its length responds to both mass and speed. The two arrows use separate scales because their units differ.'
          }
        ]
      }
    }
  };
  const quantity = (label, role, unit, description) => ({ label, role, unit, description });
  const tripleQuantities = data.quantities['scalar-triple-product'];
  for (const [key, label] of [
    ['nx', 'Cross-product x component'],
    ['ny', 'Cross-product y component'],
    ['nz', 'Cross-product z component']
  ])
    tripleQuantities[key] = quantity(
      label,
      'intermediate',
      'm²',
      'This signed component belongs to v cross w in the fixed orthonormal frame; it is not the floor-base normal u cross v.'
    );
  tripleQuantities.baseArea = quantity(
    'Floor base area',
    'intermediate',
    'm²',
    'The first two edges span a parallelogram of area length times perpendicular width; changing shear alone preserves that area.'
  );
  tripleQuantities.volume = quantity(
    'Nonnegative enclosed volume',
    'output',
    'm³',
    'The absolute scalar triple product measures capacity; a reversed signed height changes orientation but not its magnitude.'
  );
  const projectionQuantities = data.quantities['vector-projection'];
  for (const [key, label] of [
    ['px', 'Parallel x component'],
    ['py', 'Parallel y component'],
    ['pz', 'Parallel z component']
  ])
    projectionQuantities[key] = quantity(
      label,
      'intermediate',
      'm',
      'This coordinate belongs to the projection vector along the chosen nonzero guide; the three coordinates form one vector.'
    );
  for (const [key, label] of [
    ['rx', 'Residual x component'],
    ['ry', 'Residual y component'],
    ['rz', 'Residual z component']
  ])
    projectionQuantities[key] = quantity(
      label,
      'output',
      'm',
      'This coordinate belongs to the perpendicular residual, obtained by subtracting the parallel vector from the original displacement.'
    );
  projectionQuantities.parallel = quantity(
    'Signed along-guide component',
    'intermediate',
    'm',
    'The displacement dot the unit guide is a signed length; reversing the guide reverses this scalar without changing the projection vector.'
  );
  projectionQuantities.referenceNorm = quantity(
    'Guide vector length',
    'reference',
    'm',
    'The Euclidean length normalizes the guide before any component is computed; a zero guide has no unit direction.'
  );
  for (const slug of ['scalar-triple-product', 'vector-projection']) {
    const story = data.stories.find(story => story.slug === slug);
    data.links[slug] = {
      ...data.links[slug],
      effectLabel: story.summary,
      steps: story.steps.map(step => ({
        focus: step.focus,
        label: step.focusLabel,
        description: step.focusDescription
      }))
    };
  }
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
