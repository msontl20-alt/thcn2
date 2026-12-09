import type { Grade, Question, Subject } from '../types/curriculum';
import { questionsGrade3 } from './questionsGrade3';
import { questionsGrade3Extra } from './questionsGrade3Extra';
import { questionsGrade4 } from './questionsGrade4';
import { questionsGrade4Extra } from './questionsGrade4Extra';
import { questionsGrade5 } from './questionsGrade5';
import { questionsGrade5Extra } from './questionsGrade5Extra';

export const questionBank: Record<Grade, Record<Subject, Question[]>> = {
  3: {
    tinhoc: [...questionsGrade3.tinhoc, ...questionsGrade3Extra.tinhoc],
    congnghe: [...questionsGrade3.congnghe, ...questionsGrade3Extra.congnghe],
  },
  4: {
    tinhoc: [...questionsGrade4.tinhoc, ...questionsGrade4Extra.tinhoc],
    congnghe: [...questionsGrade4.congnghe, ...questionsGrade4Extra.congnghe],
  },
  5: {
    tinhoc: [...questionsGrade5.tinhoc, ...questionsGrade5Extra.tinhoc],
    congnghe: [...questionsGrade5.congnghe, ...questionsGrade5Extra.congnghe],
  },
};

