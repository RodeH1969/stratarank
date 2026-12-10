// Crystal Springs CTS quizzes. Server-side only: the answers never go to the browser.
// `launch` is the Brisbane date the quiz goes live; today's quiz is the latest one launched.
// `correct` is the index (0-3) of the right option.
module.exports = [
  {
    id: 1,
    launch: '2026-12-11',
    video: 'ep1.mp4',
    videoSeconds: 70,
    scenario: 'The caretaking agreement says the pool must be cleaned, skimmed and vacuumed weekly. The caretaker’s log shows a clean on Thursday 1 October. The pool was filthy all weekend, so on Monday 5 October the committee secretary told the manager to instruct daily cleaning from tomorrow. There’s no variation or committee resolution changing the duty.',
    questions: [
      { q: 'Based on the log, is the caretaker in breach of the weekly cleaning duty?',
        options: ['Yes, the pool was filthy so the duty wasn’t met', 'No, only 4 days have passed since the last weekly clean', 'Yes, the pool must be cleaned after every weekend', 'Can’t tell without a committee resolution'], correct: 1 },
      { q: 'Can the committee have the manager instruct daily cleaning from tomorrow?',
        options: ['Yes, the committee can direct any extra cleaning it wants', 'Yes, if the secretary puts it in writing', 'No, changing the frequency needs a proper variation of the agreement', 'Yes, but only for the next week'], correct: 2 },
      { q: 'What’s the best response to the filthy pool complaint?',
        options: ['Issue the caretaker a breach notice', 'No breach on frequency, so raise the condition with the caretaker and check the cleanliness standard in the agreement', 'Deduct the cost of an extra clean from the caretaker’s fee', 'Do nothing, because the weekly duty was met'], correct: 1 },
      { q: 'If the committee wants the pool cleaned more often, what’s the right path?',
        options: ['Tell the caretaker to start and sort out payment later', 'Hire a pool cleaner without telling the caretaker', 'Wait until the next AGM', 'Negotiate a variation the caretaker agrees to, properly approved'], correct: 3 },
      { q: 'What should the manager avoid doing?',
        options: ['Checking the caretaker’s log', 'Instructing daily cleaning as if the committee alone had the power to change the agreement', 'Raising the condition of the pool with the caretaker', 'Telling the secretary the weekly duty was met'], correct: 1 },
    ],
  },
];
