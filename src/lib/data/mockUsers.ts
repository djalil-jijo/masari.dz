import { fakerAR as faker } from '@faker-js/faker';

export type Role = 'ADMIN' | 'COUNSELOR' | 'SPECIALIST' | 'SCHOOL_SPECIALIST' | 'STUDENT' | 'UNIVERSITY_STUDENT' | 'PUPIL';
export type Status = 'ACTIVE' | 'SUSPENDED';
export type UserCategory = 'PUPIL' | 'UNIVERSITY_STUDENT' | 'PROFESSIONAL' | 'COUNSELOR' | 'SCHOOL_SPECIALIST' | 'ADMIN';

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joinDate: string;
  school?: string;
  title?: string;
  avatar?: string;
  userCategory?: UserCategory;
  gradeOrLevel?: string;
}

const algerianFirstNames = [
  'محمد', 'أحمد', 'أمين', 'ياسين', 'يوسف', 'عبد القادر', 'طارق', 'نبيل', 'كريم', 'هشام',
  'أيمن', 'حمزة', 'زكريا', 'وليد', 'عبد الرحمن', 'رفيق', 'إلياس', 'فاطمة', 'مريم', 'خديجة',
  'سارة', 'ياسمين', 'أمينة', 'إيمان', 'رانيا', 'سميرة', 'كريمة', 'نوال', 'سعاد', 'ليلى',
  'أسماء', 'نادية', 'حنان', 'مروة', 'نسرين', 'هدى'
];

const algerianLastNames = [
  'بوعلام', 'بن علي', 'منصوري', 'بلقاسم', 'مزيان', 'حداد', 'آيت مسعود', 'لعريبي', 'بوزيد',
  'بلحاج', 'قاسمي', 'شريف', 'طاهري', 'رحماني', 'سعدي', 'عبدي', 'يحياوي', 'آيت علي', 'دراوي',
  'غالمي', 'عمارة', 'حماني', 'قادري', 'سليماني', 'طالب'
];

export const generateAlgerianName = () => {
  const firstName = faker.helpers.arrayElement(algerianFirstNames);
  const lastName = faker.helpers.arrayElement(algerianLastNames);
  return `${firstName} ${lastName}`;
};

export const generateMockUsers = (count: number = 100): UserData[] => {
  const users: UserData[] = [
    // 1. تلميذ مدرسي (School Pupil)
    {
      id: '1',
      name: 'أحمد بوعلام',
      email: 'ahmed@student.com',
      role: 'PUPIL',
      status: 'ACTIVE',
      joinDate: '2023-09-01',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      title: 'تلميذ طور ثانوي',
      userCategory: 'PUPIL',
      gradeOrLevel: '3 ثانوي - شعبة علوم تجريبية',
      avatar: '🎒',
    },
    // 2. تلميذ مدرسي آخر
    {
      id: '2',
      name: 'أمين مدني',
      email: 'amin@student.com',
      role: 'PUPIL',
      status: 'ACTIVE',
      joinDate: '2023-09-15',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      title: 'تلميذ طور ثانوي',
      userCategory: 'PUPIL',
      gradeOrLevel: '2 ثانوي - شعبة رياضيات',
      avatar: '🎒',
    },
    // 3. طالبة جامعية (University Student)
    {
      id: '3',
      name: 'مروة قادري',
      email: 'student@masari.com',
      role: 'UNIVERSITY_STUDENT',
      status: 'ACTIVE',
      joinDate: '2023-10-01',
      school: 'جامعة الجزائر 2 - كلية العلوم الاجتماعية',
      title: 'طالبة جامعية وباحثة',
      userCategory: 'UNIVERSITY_STUDENT',
      gradeOrLevel: 'ماستر 2 - علم النفس العيادي والقياس النفسي',
      avatar: '👧',
    },
    // 4. مستشار التوجيه والإرشاد المدرسي والمهني
    {
      id: '4',
      name: 'أ. كمال طاهري',
      email: 'counselor@masari.com',
      role: 'COUNSELOR',
      status: 'ACTIVE',
      joinDate: '2022-09-01',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      title: 'مستشار التوجيه والإرشاد المدرسي والمهني',
      userCategory: 'COUNSELOR',
      avatar: '🧭',
    },
    // 5. أخصائي نفسي في القطاع الخاص
    {
      id: '5',
      name: 'د. خولة بلعيد',
      email: 'specialist@masari.com',
      role: 'SPECIALIST',
      status: 'ACTIVE',
      joinDate: '2023-01-15',
      title: 'أخصائية نفسية خاصة - قطاع خاص',
      userCategory: 'PROFESSIONAL',
      avatar: '🧕',
    },
    // 6. أخصائي نفسي مدرسي (الصحة المدرسية)
    {
      id: '6',
      name: 'د. خولة بلعيد',
      email: 'school-specialist@masari.com',
      role: 'SCHOOL_SPECIALIST',
      status: 'ACTIVE',
      joinDate: '2024-09-01',
      school: 'وحدة الكشف والمتابعة (UDS) - ثانوية الرياضيات بالقبة',
      title: 'أخصائية نفسية في الصحة المدرسية',
      userCategory: 'SCHOOL_SPECIALIST',
      avatar: '🧠',
    },
    // 7. مدير النظام
    {
      id: '7',
      name: 'مدير النظام',
      email: 'admin@masari.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      joinDate: '2022-01-01',
      title: 'الإدارة المركزية',
      userCategory: 'ADMIN',
      avatar: '👨‍💼',
    },
  ];

  for (let i = 0; i < count; i++) {
    const isPupil = faker.datatype.boolean();
    users.push({
      id: faker.string.uuid(),
      name: generateAlgerianName(),
      email: faker.internet.email().toLowerCase(),
      role: isPupil ? 'PUPIL' : 'UNIVERSITY_STUDENT',
      status: faker.helpers.arrayElement(['ACTIVE', 'ACTIVE', 'ACTIVE', 'SUSPENDED'] as Status[]),
      joinDate: faker.date.past({ years: 2 }).toISOString().split('T')[0],
      userCategory: isPupil ? 'PUPIL' : 'UNIVERSITY_STUDENT',
      school: isPupil ? `ثانوية ${faker.location.city()}` : `جامعة ${faker.location.city()}`,
      gradeOrLevel: isPupil ? 'ثانوي' : 'جامعي (ليسانس/ماستر)',
      avatar: isPupil ? '🎒' : '🎓',
    });
  }

  return users;
};

export const mockUsers = generateMockUsers(100);
