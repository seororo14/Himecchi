import type { AssessmentQuestion, SubjectId, TopicId } from '../types/app';
import { MATERI_CHAPTERS } from './materiChapters';

const distractors = [
  'Mengabaikan informasi penting dan bertindak tanpa alasan.',
  'Memilih tindakan yang merugikan orang lain dan lingkungan.',
  'Mengikuti pendapat tanpa memeriksa kebenarannya.',
  'Mengutamakan kepentingan sendiri tanpa tanggung jawab.',
];

const bank: AssessmentQuestion[] = [];

for (const subject of ['bahasa_indonesia','ipas','bahasa_inggris','pai','pancasila'] as SubjectId[]) {
  const chapters = MATERI_CHAPTERS.filter((chapter)=>chapter.subject===subject);
  const subjectQuestions: AssessmentQuestion[] = [];

  // 20 pilihan tunggal: checkpoint resmi dan penerapan fakta inti setiap bab.
  for (const chapter of chapters) {
    for (const q of chapter.checkpointQuestions) {
      if (subjectQuestions.length >= 20) break;
      subjectQuestions.push({
        id:`${chapter.id}_bank_mc_${subjectQuestions.length+1}`,subject,topic:chapter.id,
        type:'single_choice',difficulty:subjectQuestions.length<6?'mudah':subjectQuestions.length>=16?'HOTS':'sedang',
        prompt:q.prompt,options:q.options,correctOptionIndexes:[q.correctIndex],explanation:q.explanation,
      });
    }
    if (subjectQuestions.length >= 20) break;
    for (const fact of chapter.keyFacts) {
      if (subjectQuestions.length>=20) break;
      subjectQuestions.push({
        id:`${chapter.id}_bank_mc_${subjectQuestions.length+1}`,subject,topic:chapter.id,
        type:'single_choice',difficulty:subjectQuestions.length>=16?'HOTS':'sedang',
        prompt:`Saat mempelajari bagian “${chapter.sections[subjectQuestions.length % chapter.sections.length].heading}” pada bab “${chapter.title}”, informasi yang sesuai adalah ...`,
        options:[fact,'Informasi tersebut tidak berkaitan dengan topik bab.','Semua tindakan boleh dilakukan tanpa mempertimbangkan akibat.','Pendapat pribadi selalu lebih kuat daripada bukti.'],
        correctOptionIndexes:[0],
        explanation:`Pernyataan yang sesuai dengan materi adalah: ${fact}`,
      });
    }
    if (subjectQuestions.length>=20) break;
  }
  while(subjectQuestions.length<20) {
    const chapter=chapters[subjectQuestions.length%chapters.length];
    const fact=chapter.keyFacts[subjectQuestions.length%chapter.keyFacts.length];
    subjectQuestions.push({
      id:`${chapter.id}_bank_mc_${subjectQuestions.length+1}`,subject,topic:chapter.id,
      type:'single_choice',difficulty:'HOTS',
      prompt:`Kamu menemukan masalah yang berkaitan dengan bab “${chapter.title}”. Tindakan yang paling sesuai dengan materi adalah ...`,
      options:[fact,distractors[0],distractors[1],distractors[2]],
      correctOptionIndexes:[0],explanation:`Prinsip tersebut sejalan dengan materi: ${fact}`,
    });
  }

  // 10 pilihan ganda kompleks: dua gagasan inti harus dipilih bersama.
  for(let i=0;i<10;i++){
    const chapter=chapters[i%chapters.length];
    const points=chapter.sections.flatMap(section=>section.points);
    const a=points[i%points.length];
    const b=points[(i+1)%points.length];
    const section=chapter.sections[i%chapter.sections.length];
    const multiPrompts=[
      `Pilih DUA tindakan yang tepat saat menerapkan materi “${chapter.title}”.`,
      `Pilih DUA pernyataan yang benar tentang bagian “${section.heading}”.`,
      `Pilih DUA langkah yang membantu mencapai tujuan pembelajaran bab “${chapter.title}”.`,
      `Pilih DUA informasi yang mendukung pemahaman tentang “${section.heading}”.`,
      `Pilih DUA contoh penerapan materi “${chapter.title}” dalam kehidupan sehari-hari.`,
    ];
    const d1=distractors[i%distractors.length];
    const d2=distractors[(i+1)%distractors.length];
    subjectQuestions.push({
      id:`${chapter.id}_bank_ms_${i+1}`,subject,topic:chapter.id,type:'multiple_select',
      difficulty:i>=4?'HOTS':'sedang',
      prompt:multiPrompts[i%multiPrompts.length],
      options:[a,b,d1,d2],correctOptionIndexes:[0,1],
      explanation:`Dua jawaban benar adalah “${a}” dan “${b}”. Keduanya merupakan bagian dari materi bab.`,
    });
  }

  // 10 benar/salah: pernyataan faktual dari materi, diselingi pernyataan negasi.
  for(let i=0;i<10;i++){
    const chapter=chapters[i%chapters.length];
    const fact=chapter.keyFacts[i%chapter.keyFacts.length];
    const isTrue=i%2===0;
    subjectQuestions.push({
      id:`${chapter.id}_bank_tf_${i+1}`,subject,topic:chapter.id,type:'true_false',
      difficulty:i>=6?'HOTS':'mudah',
      prompt:isTrue
        ? `Benar atau salah: Bab “${chapter.title}” membahas hal berikut: ${fact}`
        : `Benar atau salah: Bab “${chapter.title}” tidak membahas hal berikut: ${fact}` ,
      options:['Benar','Salah'],correctBoolean:isTrue,
      explanation:isTrue
        ? `Benar. ${fact}`
        : `Salah. Materi bab justru mencakup hal tersebut: ${fact}`,
    });
  }
  if(subjectQuestions.length!==40) throw new Error(`Bank ${subject} harus tepat 40 soal, ditemukan ${subjectQuestions.length}`);
  bank.push(...subjectQuestions);
}

export const ASSESSMENT_BANK_2026 = bank;
export const ASSESSMENT_BANK_COUNTS = Object.fromEntries(
  (['bahasa_indonesia','ipas','bahasa_inggris','pai','pancasila'] as SubjectId[])
    .map((subject)=>[subject,bank.filter((question)=>question.subject===subject).length])
);
