/* Authored probability and inference questions. Models, clocks, state and
   rendering stay with the shared playground; every endpoint is a full setup. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasChanceChallenges = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const books = (oneChance, twoShare) => ({ oneChance, twoShare });
  const flags = (prior, falsePositive) => ({ prior, sensitivity: 0.9, falsePositive });
  const packets = (chance, count) => ({ chance, trials: 4, count });
  const sweep = (key, from, to) => ({ key, from, to, durationMs: 4200 });
  const stories = {
    'probability-distribution': [
      {
        id: 'remaining-book-chance',
        title: 'A share of the remaining chance',
        kicker: 'Follow the whole strip before reading one bar.',
        question:
          'At a library desk, half the check-ins return one book. Among the other half, increase the two-book share from 25% to 75%. What is the final chance of two books?',
        prediction: [
          {
            id: 'three-eighths',
            label: '37.5%',
            feedback:
              'Yes. The 75% share applies to the remaining 50%: 0.5 × 0.75 = 0.375. Find the two-book segment occupying 37.5% of the whole strip.'
          },
          {
            id: 'three-quarters',
            label: '75%',
            feedback:
              '75% describes the share within the remaining half, rather than all check-ins. Keep the one-book segment at 50%, then take 75% of what is left: the two-book bar reaches 37.5%.'
          },
          {
            id: 'one-half',
            label: '50%',
            feedback:
              '50% is the whole chance left after one-book returns. It is split between zero and two books; the two-book share takes 75% of that remainder, so its bar reaches 37.5%.'
          }
        ],
        answerId: 'three-eighths',
        start: books(0.5, 0.25),
        finish: books(0.5, 0.75),
        sweep: sweep('twoShare', 0.25, 0.75),
        view: 'geometry',
        explanation:
          'q = 0.5 reserves half the strip for one book. At r = 0.75, P(X=2) = (1−q)r = 0.375. The final masses are 0.125, 0.5 and 0.375 at the fixed counts 0, 1 and 2.',
        insight:
          'A conditional share needs its reference whole. The strip makes the remaining chance visible before it becomes a bar height.',
        connection: {
          formula: 'P(X=2) = (1 − q)r = (1 − 0.5) × 0.75 = 0.375',
          focus: ['twoShare', 'p2'],
          visual:
            'Follow r into the two-book segment and matching bar. The count stays at 2 while its probability height changes.',
          transfer: {
            question: 'If one-book check-ins have chance q = 0.2 and r stays 0.75, what is P(X=2)?',
            answer: '0.8 × 0.75 = 0.6, or 60%.'
          }
        }
      },
      {
        id: 'certain-one-book',
        title: 'When one outcome takes the whole strip',
        kicker: 'A remaining share can have nothing left to divide.',
        question:
          'Keep the two-book share r at 75%, but raise the one-book chance q from 50% to 100%. What happens to the chance of two books?',
        prediction: [
          {
            id: 'zero',
            label: 'It becomes 0%',
            feedback:
              'Yes. Once q = 1, the one-book segment fills the strip. The remaining chance is zero, and 0 × 0.75 = 0.'
          },
          {
            id: 'three-quarters',
            label: 'It becomes 75%',
            feedback:
              'r = 75% is a share of what remains after the one-book chance. At q = 100% there is no remainder, so the two-book bar disappears rather than growing to 75%.'
          },
          {
            id: 'unchanged',
            label: 'It stays at 37.5%',
            feedback:
              'That was the starting two-book probability when half the strip remained. Increasing q removes that remainder; at q = 1 the two-book probability is zero.'
          }
        ],
        answerId: 'zero',
        start: books(0.5, 0.75),
        finish: books(1, 0.75),
        sweep: sweep('oneChance', 0.5, 1),
        view: 'geometry',
        explanation:
          'P(X=2) = (1−1) × 0.75 = 0. The one-book outcome is certain, so the zero-book and two-book masses both vanish. Changing r cannot redistribute zero remaining chance.',
        insight:
          'Probabilities share one total of 1. Increasing one reserved mass changes what the other outcomes can receive.',
        connection: {
          formula: 'P(X=2) = (1 − 1) × 0.75 = 0',
          focus: ['oneChance', 'p1', 'p2'],
          visual:
            'The one-book segment fills the strip and its bar reaches 100%; the two-book bar falls to zero.',
          transfer: {
            question: 'At q = 1, would setting r = 1 make two-book returns possible?',
            answer: 'No. (1−1) × 1 = 0; all the probability is still assigned to one book.'
          }
        }
      }
    ],
    'expected-value': [
      {
        id: 'fractional-book-average',
        title: 'A fractional average of whole books',
        kicker: 'Weight each possible count before adding.',
        question:
          'Half the library check-ins return one book. Among the remaining check-ins, raise the two-book share from 25% to 75%. What is the final expected number of books per check-in?',
        prediction: [
          {
            id: 'one-quarter',
            label: '1.25 books',
            feedback:
              'Yes. The contributions are 0 × 0.125, 1 × 0.5 and 2 × 0.375. Their total is 1.25 books, shown by the gold balance point.'
          },
          {
            id: 'one',
            label: '1 book',
            feedback:
              'One is a possible outcome, but it is not the new weighted average. Two-book returns now contribute 0.75 books and one-book returns contribute 0.5, moving the balance point to 1.25.'
          },
          {
            id: 'one-half',
            label: '1.5 books',
            feedback:
              '1.5 would be 2 × 0.75, treating r as the full two-book probability and omitting one-book returns. Here p₂ = 0.5 × 0.75 = 0.375; add 0.5 + 2 × 0.375 = 1.25.'
          }
        ],
        answerId: 'one-quarter',
        start: books(0.5, 0.25),
        finish: books(0.5, 0.75),
        sweep: sweep('twoShare', 0.25, 0.75),
        view: 'geometry',
        explanation:
          'The model mean moves from 0.75 to 1.25 books. At the finish, E[X] = 0 × 0.125 + 1 × 0.5 + 2 × 0.375 = 1.25. Every single check-in still returns 0, 1 or 2 whole books.',
        insight:
          'An expected value is a probability-weighted average. It need not be a possible single outcome or a guaranteed finite-sample average.',
        connection: {
          formula: 'E[X] = 0p₀ + 1p₁ + 2p₂ = 0 + 0.5 + 0.75 = 1.25',
          focus: ['c1', 'c2', 'mean'],
          visual:
            'Follow the one-book and two-book contribution lengths into their sum and the gold balance point between 1 and 2.',
          transfer: {
            question: 'Keep q = 0.5 and set r = 0.5. Where is the model mean?',
            answer: 'At 1 book: 0.5 + 2 × 0.25 = 1.'
          }
        }
      },
      {
        id: 'same-mean-different-returns',
        title: 'Different returns, the same balance point',
        kicker: 'A mean does not describe every feature of a distribution.',
        question:
          'Start with every check-in returning one book. Move to a model in which half return zero books and half return two. What happens to the expected number of books?',
        prediction: [
          {
            id: 'same',
            label: 'It stays at 1 book',
            feedback:
              'Yes. One book with certainty has mean 1. The new mix balances 0 and 2 equally, so 0 × 0.5 + 2 × 0.5 = 1; the gold marker stays in place.'
          },
          {
            id: 'zero',
            label: 'It falls to 0 books',
            feedback:
              'The one-book bar disappears, but the two-book outcomes still contribute to the average. Their weighted contribution is 2 × 0.5 = 1, leaving the mean at 1.'
          },
          {
            id: 'two',
            label: 'It rises to 2 books',
            feedback:
              'Two books is the largest possible outcome, not the new average. Its chance is only one half; the other half return zero. The equal endpoint masses balance at 1.'
          }
        ],
        answerId: 'same',
        start: books(1, 0.5),
        finish: books(0, 0.5),
        sweep: sweep('oneChance', 1, 0),
        view: 'geometry',
        explanation:
          'The starting mean is 1 × 1 = 1 book. The finishing mean is 0 × 0.5 + 2 × 0.5 = 1 book. The probabilities change while the gold balance point stays at 1; the spread of outcomes is different.',
        insight:
          'Equal means do not imply equal distributions. Keep the bars as well as their balance point in view.',
        connection: {
          formula: 'E[X] = q + 2(1 − q) × 0.5 = q + 1 − q = 1',
          focus: ['oneChance', 'p0', 'p1', 'p2', 'mean'],
          visual:
            'Watch chance move from the center bar to the equally weighted outer bars while the gold mean marker remains at 1.',
          transfer: {
            question: 'If q = 0.4 and r is still 0.5, what is the expected count?',
            answer: 'Still 1: 0.4 + 2 × 0.6 × 0.5 = 1.'
          }
        }
      }
    ],
    entropy: [
      {
        id: 'certainty-has-no-surprise',
        title: 'A completely predictable check-in',
        kicker: 'One returned book does not mean one bit.',
        question:
          'Starting from probabilities 0.25, 0.5 and 0.25 for returning zero, one or two books, raise the one-book chance to 100%. What is the final Shannon entropy?',
        prediction: [
          {
            id: 'zero-bits',
            label: '0 bits',
            feedback:
              'Yes. The only possible outcome has probability 1, so its surprise is −log₂ 1 = 0. Its contribution bar and the total entropy both reach zero.'
          },
          {
            id: 'one-bit',
            label: '1 bit',
            feedback:
              'One book is an outcome count, not a measure of uncertainty. Once that count is certain, −1 × log₂ 1 = 0 bits; the contribution bar has no length.'
          },
          {
            id: 'same-bits',
            label: '1.5 bits',
            feedback:
              '1.5 bits was the starting weighted surprise for three possible outcomes. At certainty, the other two have zero probability and contribute zero, and the certain outcome has zero surprise.'
          }
        ],
        answerId: 'zero-bits',
        start: books(0.5, 0.5),
        finish: books(1, 0.5),
        sweep: sweep('oneChance', 0.5, 1),
        view: 'geometry',
        explanation:
          'At the finish, p₁ = 1 and p₀ = p₂ = 0. H(X) = −1 log₂ 1 = 0 bits. Zero-probability outcomes contribute zero by continuity; their individual surprise is not a finite quantity.',
        insight:
          'Shannon entropy measures model uncertainty in bits, rather than the numerical size of the book count.',
        connection: {
          formula: 'H(X) = −∑ pᵢ log₂ pᵢ = −1 × log₂ 1 = 0 bits',
          focus: ['oneChance', 'h1', 'entropy'],
          visual:
            'Follow the probability-1 row into zero surprise and a zero contribution; the summed bits bar reaches zero.',
          transfer: {
            question: 'If two books were certain instead, would the entropy be 2 bits?',
            answer: 'No. A different certain outcome still has zero Shannon entropy: −log₂ 1 = 0.'
          }
        }
      },
      {
        id: 'same-average-more-uncertainty',
        title: 'Same average, more uncertainty',
        kicker: 'A balanced pair can hide behind a familiar mean.',
        question:
          'Replace a certain one-book return with equal chances of zero or two books. The expected count stays at one. What is the final Shannon entropy?',
        prediction: [
          {
            id: 'one-bit',
            label: '1 bit, compared with 0 initially',
            feedback:
              'Yes. Each of the two possible outcomes has chance one half and surprise one bit. Their weighted contributions are one half bit each, totaling one bit.'
          },
          {
            id: 'same-zero',
            label: 'It stays at 0 bits',
            feedback:
              'The mean stays at one, but the outcome is no longer certain. Two equally possible outcomes each contribute 0.5 × 1 bit, so the summed contribution bar reaches one bit.'
          },
          {
            id: 'two-bits',
            label: 'It rises to 2 bits',
            feedback:
              'There are two possible outcomes, but entropy is not their count. Each contributes only half a bit because its one-bit surprise is weighted by probability 0.5. The total is one bit.'
          }
        ],
        answerId: 'one-bit',
        start: books(1, 0.5),
        finish: books(0, 0.5),
        sweep: sweep('oneChance', 1, 0),
        view: 'geometry',
        explanation:
          'The final probabilities are 0.5, 0 and 0.5. H(X) = −0.5 log₂ 0.5 − 0.5 log₂ 0.5 = 1 bit, even though E[X] remains 1 book. Along the path all three outcomes can be possible, so entropy need not increase at every moment.',
        insight:
          'The same average can accompany different uncertainty. The endpoint comparison does not claim that every intermediate distribution has less entropy.',
        connection: {
          formula: 'H(X) = 0.5 × 1 + 0.5 × 1 = 1 bit',
          focus: ['p0', 'p2', 'h0', 'h2', 'entropy'],
          visual:
            'The two equally probable outer outcomes each supply half a bit to the final summed bar. Watch the full path: three-way mixtures can have a larger total.',
          transfer: {
            question: 'What entropy would three equally likely book counts have?',
            answer: 'log₂ 3 ≈ 1.585 bits, using q = 1/3 and r = 0.5.'
          }
        }
      }
    ],
    'bayes-theorem': [
      {
        id: 'rare-defect-flags',
        title: 'A flag among mostly good parts',
        kicker: 'Count both routes into the flagged pool.',
        question:
          'A parts screen detects 90% of defects and falsely flags 10% of good parts. Reduce the defect share from 10% to 1%. Among flagged parts at the finish, what share is defective?',
        prediction: [
          {
            id: 'one-twelfth',
            label: 'About 8.33%',
            feedback:
              'Yes. In an ideal frequency picture of 1,000 parts, 9 defective parts and 99 good parts are flagged. The true share is 9/(9+99) = 1/12, about 8.33%.'
          },
          {
            id: 'ninety-percent',
            label: '90%',
            feedback:
              '90% is the flag chance among defective parts. The question reverses the condition: among all flags, how many come from defects? The much larger good-part group supplies 99 false flags versus 9 true flags in the 1,000-part picture.'
          },
          {
            id: 'one-percent',
            label: '1%',
            feedback:
              '1% is the defect share before seeing a flag. A flag raises that share, but both true and false flags enter the pool. Dividing 9 true flags by all 108 flags gives about 8.33%.'
          }
        ],
        answerId: 'one-twelfth',
        start: flags(0.1, 0.1),
        finish: flags(0.01, 0.1),
        sweep: sweep('prior', 0.1, 0.01),
        view: 'geometry',
        explanation:
          'P(defect and flag) = 0.01 × 0.9 = 0.009. P(good and flag) = 0.99 × 0.1 = 0.099. Therefore P(defect | flag) = 0.009/(0.009+0.099) = 1/12. These are stipulated model rates, not measured screening performance.',
        insight:
          'A reversed conditional needs a new denominator: the complete pool that matches the observed flag.',
        connection: {
          formula: 'P(defect | flag) = 0.009 / (0.009 + 0.099) = 1/12',
          focus: ['prior', 'truePositive', 'falseAlarm', 'posterior'],
          visual:
            'Follow the defect share into the true-flag part, then compare it with the entire true-plus-false flag pool.',
          transfer: {
            question:
              'With the original 10% defect share and both flag rates unchanged, what is the posterior?',
            answer: '50%: 0.09/(0.09+0.09) = 0.5.'
          }
        }
      },
      {
        id: 'fewer-false-flags',
        title: 'A cleaner flagged pool',
        kicker: 'Keep true flags fixed while false flags fall.',
        question:
          'Keep a 10% defect share and 90% detection chance. Reduce the false-flag chance among good parts from 10% to 5%. What is the final defective share among all flagged parts?',
        prediction: [
          {
            id: 'two-thirds',
            label: 'Two thirds, about 66.67%',
            feedback:
              'Yes. True flags remain 0.1 × 0.9 = 0.09 of all parts. False flags become 0.9 × 0.05 = 0.045. The true share of the flagged pool is 0.09/0.135 = 2/3.'
          },
          {
            id: 'ninety-five',
            label: '95%',
            feedback:
              '95% is the chance that a good part avoids a false flag. It is a different conditional probability. The flagged pool still contains both 0.09 true flags and 0.045 false flags, making its defective share two thirds.'
          },
          {
            id: 'ninety',
            label: '90%',
            feedback:
              'The unchanged 90% detection chance conditions on being defective. Among all flags, the remaining false flags also count in the denominator: 0.09/(0.09+0.045) = 2/3.'
          }
        ],
        answerId: 'two-thirds',
        start: flags(0.1, 0.1),
        finish: flags(0.1, 0.05),
        sweep: sweep('falsePositive', 0.1, 0.05),
        view: 'geometry',
        explanation:
          'The true-flag joint probability stays at 0.09. The false-flag joint probability halves to 0.045. The defective share of the smaller flagged pool rises from one half to two thirds; the prior and detection chance stay fixed.',
        insight:
          'A posterior can improve because the false-flag contribution shrinks, even when the detection chance does not change.',
        connection: {
          formula: 'P(defect | flag) = 0.09 / (0.09 + 0.045) = 2/3',
          focus: ['falsePositive', 'falseAlarm', 'positiveRate', 'posterior'],
          visual:
            'Watch the false-flag part shrink while the true-flag part stays fixed; read the true share within the changing total.',
          transfer: {
            question:
              'At a 2% false-flag chance, with the other two rates fixed, what would the posterior be?',
            answer: '5/6 ≈ 83.33%: 0.09/(0.09 + 0.9 × 0.02).'
          }
        }
      }
    ],
    'binomial-distribution': [
      {
        id: 'four-empty-packets',
        title: 'Four chances to avoid an empty set',
        kicker: 'No stickers requires four failures together.',
        question:
          'Open four independent packets with the same sticker chance. Raise that chance from 25% to 50%. At the finish, what is the probability of getting zero stickers?',
        prediction: [
          {
            id: 'one-sixteenth',
            label: '1/16, or 6.25%',
            feedback:
              'Yes. Every packet must be empty: (1/2) × (1/2) × (1/2) × (1/2) = 1/16. The highlighted zero-count bar shows this small probability.'
          },
          {
            id: 'one-half',
            label: '1/2, or 50%',
            feedback:
              'One half is the chance that a single packet is empty. Four independent packets must all be empty for K = 0, so multiply that chance four times: (1/2)⁴ = 1/16.'
          },
          {
            id: 'zero',
            label: '0%; a sticker is guaranteed',
            feedback:
              'More opportunities make an empty set less likely, but they do not guarantee a sticker. All four packets can still be empty, with probability (1/2)⁴ = 1/16.'
          }
        ],
        answerId: 'one-sixteenth',
        start: packets(0.25, 0),
        finish: packets(0.5, 0),
        sweep: sweep('chance', 0.25, 0.5),
        view: 'geometry',
        explanation:
          'At p = 0.5, P(K=0) = (1−p)⁴ = 1/16 = 0.0625. Its bar falls from 0.75⁴ ≈ 0.3164 at the start. Independent packets with the same fixed probability are assumptions of this binomial model.',
        insight:
          'A run of independent failures multiplies their chances. The complement gives the probability of at least one success.',
        connection: {
          formula: 'P(K=0) = (1 − p)⁴ = 0.5⁴ = 1/16',
          focus: ['chance', 'count', 'output'],
          visual:
            'Keep the selected count at zero and follow its highlighted probability bar down as the per-packet chance rises.',
          transfer: {
            question:
              'At p = 0.5, what is the chance of at least one sticker in these four packets?',
            answer: '1 − 1/16 = 15/16, or 93.75%.'
          }
        }
      },
      {
        id: 'count-the-success-positions',
        title: 'One sticker has four possible positions',
        kicker: 'Equal sequence chances do not make equal count chances.',
        question:
          'With four independent 50% packets, compare the bar for exactly one sticker with the bar for zero stickers. How much more likely is exactly one?',
        prediction: [
          {
            id: 'four-times',
            label: 'Four times as likely',
            feedback:
              'Yes. The only zero-sticker sequence is four empty packets. A single sticker can be in any one of four positions, so its bar has four times the mass: 4/16 rather than 1/16.'
          },
          {
            id: 'same',
            label: 'Equally likely',
            feedback:
              'The 16 packet sequences are equally likely, but the count groups contain different numbers of sequences. Exactly one sticker groups four sequences; zero stickers groups only one.'
          },
          {
            id: 'two-times',
            label: 'Twice as likely',
            feedback:
              'The multiplier counts possible sticker positions, rather than the two labels “zero” and “one”. There are four positions for the single sticker, giving 4/16 versus 1/16.'
          }
        ],
        answerId: 'four-times',
        start: packets(0.5, 0),
        finish: packets(0.5, 1),
        sweep: null,
        view: 'geometry',
        explanation:
          'All 16 ordered success/failure sequences have probability 1/16. Exactly one success occurs in four of them, so P(K=1) = 4/16 = 0.25. P(K=0) = 1/16. Changing the selected count highlights another bar without changing the distribution.',
        insight:
          'The binomial coefficient counts arrangements. A whole-count comparison changes the selected outcome rather than inventing fractional counts.',
        connection: {
          formula: 'P(K=1) = C(4,1)(0.5)⁴ = 4/16 = 4 × P(K=0)',
          focus: ['count', 'rows', 'output'],
          visual:
            'The bar heights stay fixed; the highlight moves from count 0 to count 1, whose probability is four times larger.',
          transfer: {
            question:
              'How many sequences contain exactly two stickers, and what probability does that give?',
            answer: 'C(4,2) = 6 sequences, so P(K=2) = 6/16 = 37.5%.'
          }
        }
      }
    ],
    'sampling-distribution': [
      {
        id: 'four-draws-half-spread',
        title: 'Four draws, half the standard error',
        kicker: 'Average more independent parcels from the same model.',
        question:
          'Parcel masses 2, 4, 8 and 10 kg are equally likely. Draw independently with replacement and average the masses. Increase the draw count from one to four. What happens to the standard error of the average?',
        prediction: [
          {
            id: 'half',
            label: 'It halves',
            feedback:
              'Yes. The individual-mass variance is 10 kg², so SE = √10/√n. Going from n = 1 to n = 4 divides the standard error by √4 = 2. The distribution of means narrows around 6 kg.'
          },
          {
            id: 'quarter',
            label: 'It falls to one quarter',
            feedback:
              'The variance of the mean falls to one quarter: 10/4 = 2.5 kg². Standard error is its square root, so it falls to one half, about 1.581 kg instead of 3.162 kg.'
          },
          {
            id: 'same',
            label: 'It stays the same',
            feedback:
              'The individual parcel-mass distribution stays the same, but the displayed distribution is now of four-draw averages. Independence with replacement gives variance 10/4 and standard error √2.5, half the one-draw value.'
          }
        ],
        answerId: 'half',
        start: { sampleSize: 1 },
        finish: { sampleSize: 4 },
        sweep: sweep('sampleSize', 1, 4),
        view: 'geometry',
        explanation:
          'The population mean is 6 kg and variance is [(2−6)²+(4−6)²+(8−6)²+(10−6)²]/4 = 10 kg². Standard error falls from √10 ≈ 3.162 kg to √(10/4) ≈ 1.581 kg. The model enumerates all 4⁴ = 256 ordered four-draw samples.',
        insight:
          'Standard error describes the spread of sample means. Whole draw-count stages enumerate complete distributions; no random sample is being drawn on screen.',
        connection: {
          formula: 'SE(X̄) = σ/√n; SE₄ / SE₁ = 1/√4 = 1/2',
          focus: ['sampleSize', 'rows', 'output'],
          visual:
            'Compare the enumerated distribution of means and the standard-error readout at whole n values. Narrower spread does not mean every average equals 6.',
          transfer: {
            question: 'With two draws instead of one, is standard error halved?',
            answer: 'No. It is multiplied by 1/√2 ≈ 0.707, giving √5 ≈ 2.236 kg.'
          }
        }
      },
      {
        id: 'average-is-not-total',
        title: 'An average is not a parcel total',
        kicker: 'The center stays put while the spread changes.',
        question:
          'Draw independently with replacement from equally likely masses 2, 4, 8 and 10 kg. Change from one draw to averaging two draws. What is the expected average mass?',
        prediction: [
          {
            id: 'six',
            label: 'It stays at 6 kg',
            feedback:
              'Yes. Each draw has expected mass 6 kg. The expected two-draw total is 12 kg, but dividing by two returns an expected average of 6 kg. The distribution remains centered there.'
          },
          {
            id: 'twelve',
            label: 'It doubles to 12 kg',
            feedback:
              '12 kg is the expected total of two parcels. This scene plots sample means, so that total is divided by two. The horizontal distribution remains centered at 6 kg.'
          },
          {
            id: 'three',
            label: 'It halves to 3 kg',
            feedback:
              'Averaging divides the sum of two masses, rather than dividing one expected mass alone. The numerator has expectation 6 + 6 = 12 kg, so the expected average is 12/2 = 6 kg.'
          }
        ],
        answerId: 'six',
        start: { sampleSize: 1 },
        finish: { sampleSize: 2 },
        sweep: sweep('sampleSize', 1, 2),
        view: 'geometry',
        explanation:
          'E[X̄] = E[(X₁+X₂)/2] = (6+6)/2 = 6 kg. The 16 equally likely ordered pairs produce a distribution of possible averages centered at 6. The large changing output is standard error, √(10/2) ≈ 2.236 kg, which measures spread rather than the center.',
        insight:
          'Averaging preserves this population mean while reducing sampling variability. Linearity of expectation explains the center; independence justifies the stated standard error.',
        connection: {
          formula: 'E[X̄] = E[(X₁ + X₂)/2] = (6 + 6)/2 = 6 kg',
          focus: ['sampleSize', 'rows'],
          visual:
            'Read the horizontal positions of the sample means: the distribution stays centered at 6 kg. The separate standard-error readout measures how widely those means vary.',
          transfer: {
            question: 'For an average of three such draws, what is the expected mass?',
            answer:
              'Still 6 kg: (6+6+6)/3 = 6. There are 4³ = 64 ordered samples in the complete model.'
          }
        }
      }
    ]
  };
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  freeze(stories);
  const EMPTY = Object.freeze([]);
  return Object.freeze({
    slugs: Object.freeze(Object.keys(stories)),
    forSlug(slug) {
      return Object.hasOwn(stories, slug) ? stories[slug] : EMPTY;
    }
  });
});
