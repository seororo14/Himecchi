const { ASSESSMENT_BANK_2026 } = require('../lib/data/assessmentBank2026.js');

const subjects = ['bahasa_indonesia', 'ipas', 'bahasa_inggris', 'pai', 'pancasila'];
const expectedTypes = { single_choice: 20, multiple_select: 10, true_false: 10 };

if (ASSESSMENT_BANK_2026.length !== 200) {
  throw new Error(`Expected 200 assessment questions, found ${ASSESSMENT_BANK_2026.length}`);
}

for (const subject of subjects) {
  const questions = ASSESSMENT_BANK_2026.filter((question) => question.subject === subject);
  if (questions.length !== 40) {
    throw new Error(`Expected 40 questions for ${subject}, found ${questions.length}`);
  }

  for (const [type, expected] of Object.entries(expectedTypes)) {
    const count = questions.filter((question) => question.type === type).length;
    if (count !== expected) {
      throw new Error(`Expected ${expected} ${type} questions for ${subject}, found ${count}`);
    }
  }

  const hots = questions.filter((question) => question.difficulty === 'HOTS').length;
  if (hots < 10) {
    throw new Error(`Expected at least 10 HOTS questions for ${subject}, found ${hots}`);
  }
}

console.log('Assessment bank verified: 200 questions, 40 per subject, all formats and HOTS thresholds passed.');
