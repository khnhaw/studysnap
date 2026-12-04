export type GradeLevel = 'ม.1' | 'ม.2' | 'ม.3' | 'ม.4' | 'ม.5' | 'ม.6';

export type SubjectId = 'chemistry' | 'math' | 'biology' | 'english';

export type CardTheme = 'periwinkle' | 'blush' | 'white';

export interface QuizQuestion {
  id: string;
  tag: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  highlightTerm: string;
}

export interface RevisionCard {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  isMono?: boolean;
  variant?: 'default' | 'blush' | 'periwinkle';
}

export interface SummaryData {
  conceptTitle: string;
  conceptBadge: string;
  conceptBody: string;
  formulaTitle: string;
  formulaCaption: string;
  formulaCode: string;
  formulaBullets: { text: string; boldPart?: string }[];
  termsTitle: string;
  terms: {
    title: string;
    description: string;
    highlight?: boolean;
  }[];
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  icon: string;
  welcomeSubtitle: string;
  welcomeSelectedBg: 'periwinkle' | 'blush';
  welcomeIconBg: 'primary' | 'orange' | 'secondary' | 'neutral';
  topicTitle: string;
  topicEnglish: string;
  daysUntilExam: number;
  initialMastery: number;
  weakPointNote: string;
  weakTopicDetail: string;
  cardTheme: CardTheme;
  summary: SummaryData;
  cards: RevisionCard[];
  quiz: QuizQuestion[];
}

export const GRADE_LEVELS: GradeLevel[] = ['ม.1', 'ม.2', 'ม.3', 'ม.4', 'ม.5', 'ม.6'];

export const MASCOT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDFHqtkATI2iO2cgo4Wb5nzJp3Ee8haNK_5rHBu8HskCHN0H2ip_DLiGvt08Mk0pjhxb7vLihsk3zaX3cLiPr_GzCZv9Ug5ir2R8r1BodnZm2yUkmB1_pOfeZZnzLrQW8_B0Jihhypq3t2gQaGiLAnVSXTGf-b8EwwY-SgaIctRw4wq7SnSOYUnfDC7CJfIo6fW9juBrpx2thHiFJLk6EzhUztFgoV2HOW_1LALR1GhR1MLc3Ncew';

export const SUBJECTS: SubjectData[] = [
  {
    id: 'chemistry',
    name: 'เคมี',
    icon: 'science',
    welcomeSubtitle: 'สมดุลเคมี • กรด-เบส',
    welcomeSelectedBg: 'periwinkle',
    welcomeIconBg: 'primary',
    topicTitle: 'สมดุลเคมี',
    topicEnglish: 'Chemical Equilibrium',
    daysUntilExam: 3,
    initialMastery: 40,
    weakPointNote: 'ผิดบ่อยเรื่องค่าคงที่สมดุล K',
    weakTopicDetail: 'พบข้อผิดพลาดซ้ำในหัวข้อ “การคำนวณค่า K” ย้อนกลับไปอ่านสรุปเพื่อเพิ่มความแม่นยำก่อนสอบ',
    cardTheme: 'periwinkle',
    summary: {
      conceptTitle: '1. สมดุลไดนามิก',
      conceptBadge: 'ประเด็นต้องจำ',
      conceptBody:
        'เกิดขึ้นในระบบปิด เมื่ออัตราการเกิดปฏิกิริยาไปข้างหน้าเท่ากับย้อนกลับ ทำให้ความเข้มข้นของสารคงที่',
      formulaTitle: '2. สูตรคำนวณค่าคงที่สมดุล (K)',
      formulaCaption: 'ปฏิกิริยา aA + bB ⇌ cC + dD',
      formulaCode: 'Kc = [C]^c [D]^d / [A]^a [B]^b',
      formulaBullets: [
        { text: 'ไม่นำสารสถานะของแข็ง (s) และของเหลวบริสุทธิ์ (l) มาคิด' },
        { text: 'ค่า K เปลี่ยนแปลงเมื่อ อุณหภูมิ (T) เปลี่ยนเท่านั้น', boldPart: 'อุณหภูมิ (T)' },
      ],
      termsTitle: '3. คำศัพท์สำคัญก่อนสอบ',
      terms: [
        {
          title: 'หลักของเลอชาเตอลิเอ',
          description: 'เมื่อรบกวนระบบสมดุล ระบบจะปรับตัวเพื่อลดการรบกวนนั้น',
          highlight: false,
        },
        {
          title: 'ตัวเร่งปฏิกิริยา (Catalyst)',
          description: 'ช่วยให้เข้าสู่สมดุลเร็วขึ้น แต่ไม่เปลี่ยนค่าคงที่สมดุล K',
          highlight: true,
        },
      ],
    },
    cards: [
      {
        id: 'chem-card-1',
        title: 'สูตรค่าคงที่สมดุล (Kc)',
        subtitle: 'Kc = [C]^c [D]^d / [A]^a [B]^b',
        detail: 'คิดเฉพาะสารสถานะแก๊ส (g) และสารละลาย (aq) ไม่คิดของแข็ง (s) และของเหลวบริสุทธิ์ (l)',
        isMono: true,
        variant: 'default',
      },
      {
        id: 'chem-card-2',
        title: 'หลักของเลอชาเตอลิเอ',
        subtitle: 'เพิ่มความเข้มข้น → สมดุลเลื่อนไปฝั่งตรงข้าม',
        detail: 'เมื่อระบบถูกรบกวนด้วยความเข้มข้น ความดัน หรืออุณหภูมิ สมดุลจะปรับตัวต้านการรบกวนนั้น',
        variant: 'periwinkle',
      },
      {
        id: 'chem-card-3',
        title: 'ผลของตัวเร่งปฏิกิริยา',
        subtitle: 'เข้าสู่สมดุลเร็วขึ้น แต่ค่า K คงเดิม',
        detail: 'ตัวเร่งปฏิกิริยาลดพลังงานก่อกัมมันต์ (Ea) ทั้งไปข้างหน้าและย้อนกลับเท่าๆ กัน',
        variant: 'default',
      },
    ],
    quiz: [
      {
        id: 'chem-q1',
        tag: 'พื้นฐานสมดุล',
        question: 'ข้อใดเป็นเงื่อนไขสำคัญที่ทำให้ระบบเข้าสู่ “สมดุลไดนามิก” ได้?',
        options: [
          { id: 'a', label: 'ก. ต้องเป็นระบบเปิดและอุณหภูมิสูงตลอดเวลา', isCorrect: false },
          { id: 'b', label: 'ข. อัตราการเกิดปฏิกิริยาไปข้างหน้าเท่ากับย้อนกลับในระบบปิด', isCorrect: true },
          { id: 'c', label: 'ค. ความเข้มข้นของสารตั้งต้นต้องเท่ากับผลิตภัณฑ์เสมอ', isCorrect: false },
          { id: 'd', label: 'ง. ปฏิกิริยาต้องหยุดนิ่งไม่มีการเปลี่ยนแปลงโมเลกุล', isCorrect: false },
        ],
        explanation:
          'ถูกต้อง! ในระบบปิดเมื่ออัตราการเกิดปฏิกิริยาไปข้างหน้าเท่ากับอัตราการเกิดปฏิกิริยาย้อนกลับ ความเข้มข้นของสารจะคงที่ เรียกว่าสมดุลไดนามิก',
        highlightTerm: 'อัตราไปข้างหน้า = อัตราย้อนกลับ',
      },
      {
        id: 'chem-q2',
        tag: 'สูตรค่า K',
        question: 'ในการเขียนสมการค่าคงที่สมดุล Kc สารในสถานะใดที่ไม่นำมาคิดในสมการ?',
        options: [
          { id: 'a', label: 'ก. แก๊ส (g) และสารละลาย (aq)', isCorrect: false },
          { id: 'b', label: 'ข. แก๊ส (g) เท่านั้น', isCorrect: false },
          { id: 'c', label: 'ค. ของแข็ง (s) และของเหลวบริสุทธิ์ (l)', isCorrect: true },
          { id: 'd', label: 'ง. สารละลายกรดและเบสทั้งหมด', isCorrect: false },
        ],
        explanation:
          'ถูกต้อง! ของแข็ง (s) และของเหลวบริสุทธิ์ (l) มีความเข้มข้นคงที่ จึงไม่นำมาเขียนในนิพจน์ค่าคงที่สมดุล Kc',
        highlightTerm: 'ของแข็ง (s) และของเหลวบริสุทธิ์ (l)',
      },
      {
        id: 'chem-q3',
        tag: 'จุดที่ผิดบ่อย',
        question: 'ปัจจัยใดต่อไปนี้ที่ทำให้ค่าคงที่สมดุล (K) ของปฏิกิริยาเปลี่ยนแปลง?',
        options: [
          { id: 'a', label: 'ก. การเติมตัวเร่งปฏิกิริยา', isCorrect: false },
          { id: 'b', label: 'ข. การเปลี่ยนแปลงอุณหภูมิ', isCorrect: true },
          { id: 'c', label: 'ค. การเพิ่มความเข้มข้นสารตั้งต้น', isCorrect: false },
          { id: 'd', label: 'ง. การลดปริมาตรภาชนะ', isCorrect: false },
        ],
        explanation:
          'ถูกต้อง! ค่าคงที่สมดุล (K) ขึ้นอยู่กับ อุณหภูมิ เพียงอย่างเดียว ส่วนความเข้มข้น ความดัน หรือตัวเร่งปฏิกิริยาไม่ทำให้ค่า K เปลี่ยน',
        highlightTerm: 'อุณหภูมิ',
      },
      {
        id: 'chem-q4',
        tag: 'เลอชาเตอลิเอ',
        question: 'สำหรับปฏิกิริยา N2(g) + 3H2(g) ⇌ 2NH3(g) หากเพิ่มความดันโดยลดปริมาตร สมดุลจะเลื่อนไปทางใด?',
        options: [
          { id: 'a', label: 'ก. เลื่อนไปทางขวา (ฝั่งผลิตภัณฑ์ ที่มีโมลแก๊สน้อยกว่า)', isCorrect: true },
          { id: 'b', label: 'ข. เลื่อนไปทางซ้าย (ฝั่งสารตั้งต้น)', isCorrect: false },
          { id: 'c', label: 'ค. สมดุลไม่เปลี่ยนแปลง', isCorrect: false },
          { id: 'd', label: 'ง. ค่า K เพิ่มขึ้นเป็นสองเท่า', isCorrect: false },
        ],
        explanation:
          'ถูกต้อง! การเพิ่มความดันทำให้ระบบปรับตัวไปทางฝั่งที่มีจำนวนโมลของแก๊สน้อยกว่า (ฝั่งสารตั้งต้น 4 โมล → ผลิตภัณฑ์ 2 โมล)',
        highlightTerm: 'ฝั่งที่มีจำนวนโมลแก๊สน้อยกว่า',
      },
      {
        id: 'chem-q5',
        tag: 'ตัวเร่งปฏิกิริยา',
        question: 'การเติมตัวเร่งปฏิกิริยา (Catalyst) ลงในระบบที่อยู่ในสมดุลแล้ว จะเกิดผลอย่างไร?',
        options: [
          { id: 'a', label: 'ก. ทำให้ได้ปริมาณผลิตภัณฑ์มากขึ้น', isCorrect: false },
          { id: 'b', label: 'ข. ทำให้ค่า Kc สูงขึ้น', isCorrect: false },
          { id: 'c', label: 'ค. สมดุลไม่เปลี่ยนตำแหน่ง แต่ช่วยให้ระบบใหม่เข้าสมดุลเร็วขึ้น', isCorrect: true },
          { id: 'd', label: 'ง. ลดอุณหภูมิของปฏิกิริยาลง', isCorrect: false },
        ],
        explanation:
          'ถูกต้อง! ตัวเร่งปฏิกิริยาลดค่าพลังงานก่อกัมมันต์ (Ea) ของทั้งปฏิกิริยาไปข้างหน้าและย้อนกลับเท่ากัน จึงไม่เปลี่ยนตำแหน่งสมดุลและค่า K',
        highlightTerm: 'เข้าสู่สมดุลเร็วขึ้น แต่ไม่เปลี่ยนค่า K',
      },
    ],
  },
  {
    id: 'math',
    name: 'คณิตศาสตร์',
    icon: 'calculate',
    welcomeSubtitle: 'จำนวนเชิงซ้อน • เวกเตอร์',
    welcomeSelectedBg: 'blush',
    welcomeIconBg: 'orange',
    topicTitle: 'จำนวนเชิงซ้อน',
    topicEnglish: 'Complex Numbers',
    daysUntilExam: 6,
    initialMastery: 65,
    weakPointNote: 'ทบทวนรูปเชิงขั้วและค่าสัมบูรณ์',
    weakTopicDetail: 'ควรฝึกเปลี่ยนรูป z = a + bi เป็นรูปเชิงขั้ว r(cosθ + isinθ) และใช้ทฤษฎีบทเดอมัวฟ์',
    cardTheme: 'blush',
    summary: {
      conceptTitle: '1. นิยามและหน่วยจินตภาพ (i)',
      conceptBadge: 'ประเด็นต้องจำ',
      conceptBody:
        'จำนวนเชิงซ้อน z = a + bi โดย a เป็นส่วนจริง และ b เป็นส่วนจินตภาพ ซึ่ง i² = -1 และวนรอบทุกๆ กำลัง 4',
      formulaTitle: '2. ค่าสัมบูรณ์และรูปเชิงขั้ว',
      formulaCaption: 'สำหรับ z = a + bi และมุม θ ในจตุภาคที่ถูกต้อง',
      formulaCode: '|z| = √(a² + b²),  z = r(cosθ + i sinθ)',
      formulaBullets: [
        { text: 'สมบัติค่าสัมบูรณ์: |z1 · z2| = |z1| · |z2| และ |z^n| = |z|^n' },
        { text: 'สังยุค (Conjugate): z̄ = a - bi โดย z · z̄ = |z|²', boldPart: 'z · z̄ = |z|²' },
      ],
      termsTitle: '3. ทฤษฎีบทสำคัญก่อนสอบ',
      terms: [
        {
          title: 'ทฤษฎีบทของเดอมัวฟ์ (De Moivre)',
          description: '[r(cosθ + i sinθ)]^n = r^n(cos nθ + i sin nθ) ใช้ยกกำลังจำนวนเชิงซ้อนได้อย่างรวดเร็ว',
          highlight: false,
        },
        {
          title: 'การหารากที่ n ของจำนวนเชิงซ้อน',
          description: 'จะได้คำตอบทั้งหมด n ราก โดยมีขนาดเท่ากันคือ r^(1/n) และมุมห่างกันทีละ 360°/n',
          highlight: true,
        },
      ],
    },
    cards: [
      {
        id: 'math-card-1',
        title: 'ค่าสัมบูรณ์ของจำนวนเชิงซ้อน',
        subtitle: '|a + bi| = √(a² + b²)',
        detail: 'คือระยะห่างจากจุดกำเนิด (0,0) ถึงจุด (a,b) ในระนาบเชิงซ้อน',
        isMono: true,
        variant: 'default',
      },
      {
        id: 'math-card-2',
        title: 'การวนรอบของกำลัง i',
        subtitle: 'i¹=i, i²=-1, i³=-i, i⁴=1',
        detail: 'นำเลขชี้กำลังหารด้วย 4 แล้วดูเศษเพื่อหาค่า i^n ได้ทันที',
        variant: 'periwinkle',
      },
      {
        id: 'math-card-3',
        title: 'สังยุค (Conjugate)',
        subtitle: 'z · z̄ = a² + b² = |z|²',
        detail: 'ใช้กำจัดส่วนจินตภาพที่ตัวส่วนเวลาหารจำนวนเชิงซ้อน',
        variant: 'default',
      },
    ],
    quiz: [
      {
        id: 'math-q1',
        tag: 'กำลังของ i',
        question: 'ค่าของ i²⁰²⁶ เท่ากับข้อใด?',
        options: [
          { id: 'a', label: 'ก. 1', isCorrect: false },
          { id: 'b', label: 'ข. -1', isCorrect: true },
          { id: 'c', label: 'ค. i', isCorrect: false },
          { id: 'd', label: 'ง. -i', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! 2026 หารด้วย 4 เหลือเศษ 2 ดังนั้น i²⁰²⁶ = i² = -1',
        highlightTerm: 'เศษ 2 → i² = -1',
      },
      {
        id: 'math-q2',
        tag: 'ค่าสัมบูรณ์',
        question: 'กำหนด z = 3 - 4i ค่าของ |z| เท่ากับเท่าใด?',
        options: [
          { id: 'a', label: 'ก. 5', isCorrect: true },
          { id: 'b', label: 'ข. 7', isCorrect: false },
          { id: 'c', label: 'ค. √7', isCorrect: false },
          { id: 'd', label: 'ง. 25', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! |3 - 4i| = √(3² + (-4)²) = √(9 + 16) = √25 = 5',
        highlightTerm: '|z| = √(3² + (-4)²) = 5',
      },
      {
        id: 'math-q3',
        tag: 'สังยุค',
        question: 'ถ้า z = 2 + 5i แล้ว z · z̄ มีค่าเท่ากับข้อใด?',
        options: [
          { id: 'a', label: 'ก. -21', isCorrect: false },
          { id: 'b', label: 'ข. 29', isCorrect: true },
          { id: 'c', label: 'ค. 4 - 25i', isCorrect: false },
          { id: 'd', label: 'ง. 29i', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! z · z̄ = a² + b² = 2² + 5² = 4 + 25 = 29',
        highlightTerm: 'z · z̄ = a² + b²',
      },
      {
        id: 'math-q4',
        tag: 'รูปเชิงขั้ว',
        question: 'จำนวนเชิงซ้อน z = -1 + √3 i อยู่ในจตุภาคใด และมีมุม θ เท่าใด?',
        options: [
          { id: 'a', label: 'ก. จตุภาคที่ 1, θ = 60°', isCorrect: false },
          { id: 'b', label: 'ข. จตุภาคที่ 2, θ = 120°', isCorrect: true },
          { id: 'c', label: 'ค. จตุภาคที่ 3, θ = 240°', isCorrect: false },
          { id: 'd', label: 'ง. จตุภาคที่ 4, θ = 300°', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! ค่า a = -1 (<0) และ b = √3 (>0) จึงอยู่ในจตุภาคที่ 2 และ tanθ = -√3 ทำให้ θ = 120°',
        highlightTerm: 'จตุภาคที่ 2 (θ = 120°)',
      },
      {
        id: 'math-q5',
        tag: 'เดอมัวฟ์',
        question: 'ถ้า z = 2(cos 30° + i sin 30°) ค่าของ z³ คือข้อใด?',
        options: [
          { id: 'a', label: 'ก. 6i', isCorrect: false },
          { id: 'b', label: 'ข. 8', isCorrect: false },
          { id: 'c', label: 'ค. 8i', isCorrect: true },
          { id: 'd', label: 'ง. -8i', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! z³ = 2³(cos 90° + i sin 90°) = 8(0 + i) = 8i',
        highlightTerm: 'r³(cos 3θ + i sin 3θ)',
      },
    ],
  },
  {
    id: 'biology',
    name: 'ชีววิทยา',
    icon: 'biotech',
    welcomeSubtitle: 'การแบ่งเซลล์ • พันธุศาสตร์',
    welcomeSelectedBg: 'periwinkle',
    welcomeIconBg: 'secondary',
    topicTitle: 'การแบ่งเซลล์',
    topicEnglish: 'Cell Division',
    daysUntilExam: 9,
    initialMastery: 90,
    weakPointNote: 'Mitosis & Meiosis พร้อมสอบ',
    weakTopicDetail: 'เข้าใจลำดับระยะ PMAT ดีแล้ว ทบทวนความต่างของจำนวนโครโมโซมและ Crossing Over เพิ่มความมั่นใจเต็ม 100%',
    cardTheme: 'white',
    summary: {
      conceptTitle: '1. วัฏจักรเซลล์ (Cell Cycle)',
      conceptBadge: 'ประเด็นต้องจำ',
      conceptBody:
        'ประกอบด้วยระยะ Interphase (G1, S, G2) ที่เซลล์เตรียมพร้อมและจำลอง DNA ในระยะ S ก่อนเข้าสู่ระยะแบ่งนิวเคลียส (M phase)',
      formulaTitle: '2. เปรียบเทียบ Mitosis vs Meiosis',
      formulaCaption: 'สรุปจำนวนเซลล์ลูกและชุดโครโมโซม',
      formulaCode: 'Mitosis: 2n → 2 เซลล์ (2n)  |  Meiosis: 2n → 4 เซลล์ (n)',
      formulaBullets: [
        { text: 'Mitosis: แบ่งเซลล์ร่างกาย ได้เซลล์ใหม่เหมือนเดิมทุกประการ' },
        { text: 'Meiosis: แบ่งเซลล์สืบพันธุ์ เกิด Crossing Over ในระยะ Prophase I', boldPart: 'Prophase I' },
      ],
      termsTitle: '3. ลำดับระยะสำคัญก่อนสอบ',
      terms: [
        {
          title: 'Metaphase (ระยะเรียงตัวกลางเซลล์)',
          description: 'โครโมโซมเรียงตัวเป็นแนวกึ่งกลางเซลล์ เหมาะแก่การตรวจนับและถ่ายภาพแคริโอไทป์มากที่สุด',
          highlight: false,
        },
        {
          title: 'Anaphase (ระยะแยกซิสเตอร์โครมาทิด)',
          description: 'เส้นใยสปินเดิลหดสั้น ดึงโครมาทิดแยกออกจากกันไปยังขั้วตรงข้ามของเซลล์',
          highlight: true,
        },
      ],
    },
    cards: [
      {
        id: 'bio-card-1',
        title: 'Crossing Over เกิดที่ระยะใด',
        subtitle: 'Prophase I ของ Meiosis I',
        detail: 'การแลกเปลี่ยนชิ้นส่วนโครมาทิดระหว่าง Homologous Chromosome ทำให้เกิดความแปรผันทางพันธุกรรม',
        variant: 'default',
      },
      {
        id: 'bio-card-2',
        title: 'ระยะจำลอง DNA (S Phase)',
        subtitle: 'อยู่ในระยะ Interphase',
        detail: 'ปริมาณ DNA เพิ่มขึ้นเป็น 2 เท่า แต่จำนวนชุดโครโมโซม (n) ยังคงเดิม',
        variant: 'periwinkle',
      },
      {
        id: 'bio-card-3',
        title: 'ระยะนับโครโมโซมได้ชัดสุด',
        subtitle: 'Metaphase',
        detail: 'โครโมโซมหดตัวสั้นที่สุดและเรียงตัวอยู่บนระนาบกลางเซลล์ (Equatorial plate)',
        variant: 'default',
      },
    ],
    quiz: [
      {
        id: 'bio-q1',
        tag: 'Interphase',
        question: 'การจำลองตัวเองของ DNA (DNA Replication) เกิดขึ้นในระยะใดของวัฏจักรเซลล์?',
        options: [
          { id: 'a', label: 'ก. ระยะ G1', isCorrect: false },
          { id: 'b', label: 'ข. ระยะ S', isCorrect: true },
          { id: 'c', label: 'ค. ระยะ Prophase', isCorrect: false },
          { id: 'd', label: 'ง. ระยะ Telophase', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! ระยะ S (Synthesis phase) เป็นระยะที่เซลล์สังเคราะห์และจำลองสาย DNA เพิ่มเป็นสองเท่า',
        highlightTerm: 'ระยะ S (Synthesis)',
      },
      {
        id: 'bio-q2',
        tag: 'ความหลากหลาย',
        question: 'ปรากฏการณ์ Crossing Over ซึ่งก่อให้เกิดความหลากหลายทางพันธุกรรมเกิดในระยะใด?',
        options: [
          { id: 'a', label: 'ก. Prophase ของ Mitosis', isCorrect: false },
          { id: 'b', label: 'ข. Metaphase I ของ Meiosis', isCorrect: false },
          { id: 'c', label: 'ค. Prophase I ของ Meiosis', isCorrect: true },
          { id: 'd', label: 'ง. Anaphase II ของ Meiosis', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! Crossing Over เกิดขึ้นระหว่าง Homologous Chromosome ที่เข้าคู่กันในระยะ Prophase I',
        highlightTerm: 'Prophase I ของ Meiosis',
      },
      {
        id: 'bio-q3',
        tag: 'แคริโอไทป์',
        question: 'หากนักวิทยาศาสตร์ต้องการศึกษารูปร่างและนับจำนวนโครโมโซม ควรหยุดเซลล์ไว้ที่ระยะใด?',
        options: [
          { id: 'a', label: 'ก. Interphase', isCorrect: false },
          { id: 'b', label: 'ข. Metaphase', isCorrect: true },
          { id: 'c', label: 'ค. Anaphase', isCorrect: false },
          { id: 'd', label: 'ง. Telophase', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! ในระยะ Metaphase โครโมโซมหดสั้นและหนาที่สุด พร้อมเรียงตัวที่แนวกึ่งกลางเซลล์',
        highlightTerm: 'Metaphase',
      },
      {
        id: 'bio-q4',
        tag: 'Meiosis',
        question: 'เซลล์เริ่มต้น 2n = 46 เมื่อผ่านการแบ่งแบบ Meiosis สมบูรณ์ จะได้เซลล์ลูกกี่เซลล์ และมีโครโมโซมกี่แท่ง?',
        options: [
          { id: 'a', label: 'ก. 2 เซลล์, เซลล์ละ 46 แท่ง', isCorrect: false },
          { id: 'b', label: 'ข. 4 เซลล์, เซลล์ละ 46 แท่ง', isCorrect: false },
          { id: 'c', label: 'ค. 4 เซลล์, เซลล์ละ 23 แท่ง', isCorrect: true },
          { id: 'd', label: 'ง. 2 เซลล์, เซลล์ละ 23 แท่ง', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! Meiosis แบ่งต่อเนื่อง 2 รอบ ได้เซลล์สืบพันธุ์ 4 เซลล์ที่มีโครโมโซมลดลงครึ่งหนึ่ง (n = 23)',
        highlightTerm: '4 เซลล์, n = 23',
      },
      {
        id: 'bio-q5',
        tag: 'Cytokinesis',
        question: 'การแบ่งไซโทพลาสซึมของเซลล์พืชแตกต่างจากเซลล์สัตว์อย่างไร?',
        options: [
          { id: 'a', label: 'ก. เซลล์พืชสร้าง Cell Plate จากตรงกลางออกสู่ด้านข้าง', isCorrect: true },
          { id: 'b', label: 'ข. เซลล์พืชคอดกิ่วของเยื่อหุ้มเซลล์จากด้านนอกเข้าด้านใน', isCorrect: false },
          { id: 'c', label: 'ค. เซลล์พืชไม่แบ่งไซโทพลาสซึม', isCorrect: false },
          { id: 'd', label: 'ง. เซลล์สัตว์สร้างผนังเซลล์กั้นกลาง', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! เซลล์พืชมีผนังเซลล์แข็ง จึงสร้างแผ่นกั้นเซลล์ (Cell Plate) จากกอลจิบอดีกลางเซลล์ขยายออกไปด้านข้าง',
        highlightTerm: 'Cell Plate',
      },
    ],
  },
  {
    id: 'english',
    name: 'ภาษาอังกฤษ',
    icon: 'translate',
    welcomeSubtitle: 'Tenses • Reading • Vocab',
    welcomeSelectedBg: 'periwinkle',
    welcomeIconBg: 'neutral',
    topicTitle: 'Tenses & Conditionals',
    topicEnglish: 'English Grammar',
    daysUntilExam: 5,
    initialMastery: 55,
    weakPointNote: 'สับสน Past Perfect กับ Past Simple',
    weakTopicDetail: 'ทบทวนลำดับเหตุการณ์ในอดีต (เกิดก่อนใช้ had + V.3, เกิดทีหลังใช้ V.2) และ If-Clause แบบที่ 2–3',
    cardTheme: 'periwinkle',
    summary: {
      conceptTitle: '1. Past Perfect vs Past Simple',
      conceptBadge: 'ประเด็นต้องจำ',
      conceptBody:
        'เมื่อมี 2 เหตุการณ์เกิดในอดีตต่อเนื่องกัน เหตุการณ์ที่เกิดก่อนใช้ Past Perfect (had + V.3) และเหตุการณ์ที่เกิดทีหลังใช้ Past Simple (V.2)',
      formulaTitle: '2. โครงสร้าง If-Clause (Conditionals)',
      formulaCaption: 'สรุป 3 แบบที่ออกสอบบ่อยที่สุด',
      formulaCode: 'Type 2: If + V.2, S + would + V.inf  |  Type 3: If + had V.3, S + would have V.3',
      formulaBullets: [
        { text: 'Type 1 (เป็นไปได้จริงในอนาคต): If + V.1, will + V.inf' },
        { text: 'Type 2 ใช้กับเรื่องสมมติตรงข้ามความจริงในปัจจุบัน (ใช้ were กับทุกประธาน)', boldPart: 'were กับทุกประธาน' },
      ],
      termsTitle: '3. จุดจับผิด Grammar ก่อนสอบ',
      terms: [
        {
          title: 'Since / For กับ Present Perfect',
          description: 'Since + จุดเริ่มต้นของเวลา (เช่น since 2022) ส่วน For + ระยะเวลาทั้งหมด (เช่น for 3 years)',
          highlight: false,
        },
        {
          title: 'Subject-Verb Agreement',
          description: 'คำนามนับไม่ได้ หรือวลีที่ขึ้นต้นด้วย Each / Every / Either / Neither ใช้กริยาเอกพจน์เสมอ',
          highlight: true,
        },
      ],
    },
    cards: [
      {
        id: 'eng-card-1',
        title: 'Past Perfect (เกิดก่อนในอดีต)',
        subtitle: 'S + had + V.3 (before S + V.2)',
        detail: 'ใช้เน้นเหตุการณ์ที่จบสมบูรณ์ก่อนอีกเหตุการณ์หนึ่งในอดีต',
        isMono: true,
        variant: 'default',
      },
      {
        id: 'eng-card-2',
        title: 'If-Clause Type 3 (อดีตที่เป็นไปไม่ได้)',
        subtitle: 'If + S + had + V.3, S + would have + V.3',
        detail: 'ใช้เสียดายหรือสมมติเหตุการณ์ที่ผ่านไปแล้วในอดีต',
        variant: 'periwinkle',
      },
      {
        id: 'eng-card-3',
        title: 'Present Perfect Continuous',
        subtitle: 'S + has/have + been + V.ing',
        detail: 'เน้นความต่อเนื่องของการกระทำจากอดีตจนถึงปัจจุบัน (มักพบ for/since)',
        variant: 'default',
      },
    ],
    quiz: [
      {
        id: 'eng-q1',
        tag: 'Past Perfect',
        question: 'By the time we arrived at the station, the train _______.',
        options: [
          { id: 'a', label: 'ก. already left', isCorrect: false },
          { id: 'b', label: 'ข. had already left', isCorrect: true },
          { id: 'c', label: 'ค. has already left', isCorrect: false },
          { id: 'd', label: 'ง. was leaving', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! รถไฟออกไปก่อนที่พวกเราจะไปถึง (arrived = V.2) เหตุการณ์ที่เกิดก่อนจึงใช้ had + V.3',
        highlightTerm: 'had already left',
      },
      {
        id: 'eng-q2',
        tag: 'If-Clause Type 2',
        question: 'If I _______ you, I would review the chemistry summary tonight.',
        options: [
          { id: 'a', label: 'ก. am', isCorrect: false },
          { id: 'b', label: 'ข. was', isCorrect: false },
          { id: 'c', label: 'ค. were', isCorrect: true },
          { id: 'd', label: 'ง. had been', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! ประโยคเงื่อนไขแบบที่ 2 (would + V.inf) สมมติสิ่งที่ไม่เป็นจริงในปัจจุบัน นิยมใช้ were กับทุกประธาน',
        highlightTerm: 'If I were you',
      },
      {
        id: 'eng-q3',
        tag: 'Since vs For',
        question: 'Nadia has lived in Bangkok _______ more than five years.',
        options: [
          { id: 'a', label: 'ก. since', isCorrect: false },
          { id: 'b', label: 'ข. for', isCorrect: true },
          { id: 'c', label: 'ค. during', isCorrect: false },
          { id: 'd', label: 'ง. ago', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! more than five years เป็นระยะเวลา (duration) จึงต้องใช้คู่กับ for',
        highlightTerm: 'for + ระยะเวลา',
      },
      {
        id: 'eng-q4',
        tag: 'Subject-Verb',
        question: 'Each of the students _______ ready for the midterm exam.',
        options: [
          { id: 'a', label: 'ก. is', isCorrect: true },
          { id: 'b', label: 'ข. are', isCorrect: false },
          { id: 'c', label: 'ค. were', isCorrect: false },
          { id: 'd', label: 'ง. have been', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! ประธานหลักคือ Each (แต่ละคน) ซึ่งเป็นเอกพจน์ จึงต้องใช้กริยาเอกพจน์ is',
        highlightTerm: 'Each of + N(พหูพจน์) + V(เอกพจน์)',
      },
      {
        id: 'eng-q5',
        tag: 'Passive Voice',
        question: 'The final science report _______ by the team yesterday.',
        options: [
          { id: 'a', label: 'ก. submitted', isCorrect: false },
          { id: 'b', label: 'ข. was submitted', isCorrect: true },
          { id: 'c', label: 'ค. is submitted', isCorrect: false },
          { id: 'd', label: 'ง. submits', isCorrect: false },
        ],
        explanation: 'ถูกต้อง! รายงานถูกส่ง (Passive) และมีคำบอกเวลาอดีต yesterday จึงใช้ was + V.3',
        highlightTerm: 'was submitted',
      },
    ],
  },
];
