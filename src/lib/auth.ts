import { Role, UserData } from './data/mockUsers';

export const REGISTERED_ACCOUNTS: Record<string, { password: string; user: UserData; redirectPath: string }> = {
  // 1. حساب التلميذ المدرسي (طور ثانوي / متوسط - K-12 Pupil)
  'pupil@masari.com': {
    password: 'pupil123',
    redirectPath: '/pupil/dashboard',
    user: {
      id: 'usr_pupil_01',
      name: 'أحمد بوعلام',
      email: 'pupil@masari.com',
      role: 'PUPIL',
      title: 'تلميذ طور ثانوي',
      status: 'ACTIVE',
      joinDate: '2023-09-01',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      gradeOrLevel: '3 ثانوي - شعبة علوم تجريبية',
      userCategory: 'PUPIL',
      avatar: '🎒',
    },
  },
  // مسار بديل للتلميذ
  'ahmed@student.com': {
    password: 'pupil123',
    redirectPath: '/pupil/dashboard',
    user: {
      id: 'usr_pupil_01',
      name: 'أحمد بوعلام',
      email: 'ahmed@student.com',
      role: 'PUPIL',
      title: 'تلميذ طور ثانوي',
      status: 'ACTIVE',
      joinDate: '2023-09-01',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      gradeOrLevel: '3 ثانوي - شعبة علوم تجريبية',
      userCategory: 'PUPIL',
      avatar: '🎒',
    },
  },

  // 2. حساب الطالبة الجامعية (التعليم العالي / مذكرات التخرج والبحث العلمي)
  'student@masari.com': {
    password: 'student123',
    redirectPath: '/dashboard',
    user: {
      id: 'usr_student_01',
      name: 'مرحبا بك',
      email: 'student@masari.com',
      role: 'UNIVERSITY_STUDENT',
      title: 'طالبة جامعية (مذكرات وبحوث)',
      status: 'ACTIVE',
      joinDate: '2024-09-01',
      school: 'جامعة الجزائر 2 - كلية العلوم الاجتماعية',
      gradeOrLevel: 'ماستر 2 - علم النفس والبحث العلمي',
      userCategory: 'UNIVERSITY_STUDENT',
      avatar: '👧',
    },
  },

  // 3. حساب الأخصائي النفسي في القطاع الخاص
  'specialist@masari.com': {
    password: 'specialist123',
    redirectPath: '/specialist/dashboard',
    user: {
      id: 'usr_specialist_01',
      name: 'د. خولة بلعيد',
      email: 'specialist@masari.com',
      role: 'SPECIALIST',
      title: 'أخصائية نفسية خاصة',
      status: 'ACTIVE',
      joinDate: '2023-01-15',
      userCategory: 'PROFESSIONAL',
      avatar: '🧕',
    },
  },

  // 4. حساب مستشار التوجيه والإرشاد المدرسي والمهني
  'counselor@masari.com': {
    password: 'counselor123',
    redirectPath: '/counselor/dashboard',
    user: {
      id: 'usr_counselor_01',
      name: 'أ. كمال طاهري',
      email: 'counselor@masari.com',
      role: 'COUNSELOR',
      title: 'مستشار التوجيه والإرشاد المدرسي والمهني',
      status: 'ACTIVE',
      joinDate: '2022-09-01',
      school: 'ثانوية الرياضيات الوطنية بالقبة',
      userCategory: 'COUNSELOR',
      avatar: '🧭',
    },
  },

  // 5. حساب الأخصائي النفسي المدرسي (الصحة المدرسية)
  'school-specialist@masari.com': {
    password: 'school123',
    redirectPath: '/school-specialist/dashboard',
    user: {
      id: 'usr_school_specialist_01',
      name: 'د. خولة بلعيد',
      email: 'school-specialist@masari.com',
      role: 'SCHOOL_SPECIALIST',
      title: 'أخصائية نفسية في الصحة المدرسية',
      status: 'ACTIVE',
      joinDate: '2024-09-01',
      school: 'وحدة الكشف والمتابعة (UDS) - ثانوية الرياضيات بالقبة',
      userCategory: 'SCHOOL_SPECIALIST',
      avatar: '🧠',
    },
  },

  // 6. حساب مدير النظام المركزي (Admin)
  'admin@masari.com': {
    password: 'admin123',
    redirectPath: '/admin',
    user: {
      id: 'usr_admin_01',
      name: 'مدير النظام',
      email: 'admin@masari.com',
      role: 'ADMIN',
      title: 'الإدارة العامة للمنصة',
      status: 'ACTIVE',
      joinDate: '2022-01-01',
      userCategory: 'ADMIN',
      avatar: '👨‍💼',
    },
  },
};

export function getCurrentUser(): UserData | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('masari_session_user');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
}

export function setCurrentSession(user: UserData) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('masari_session_user', JSON.stringify(user));
  localStorage.setItem('userRole', user.role);
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('masari_session_user');
  localStorage.removeItem('userRole');
}
