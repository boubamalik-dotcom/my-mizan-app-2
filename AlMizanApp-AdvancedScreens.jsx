import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  Globe,
  Book,
  Users,
  TrendingUp,
  BarChart3,
  MessageCircle,
  Heart,
  Search,
  Bell,
  Settings,
  LogOut,
  ArrowUp,
  ArrowDown,
  Star,
  Medal,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Send,
  Paperclip,
  Smile,
  Plus,
  Minus,
  Filter,
  Download,
  Share2,
  Lock,
  Mail,
  Phone,
  MapPin,
  Lightbulb
} from 'lucide-react';

// ============================================================================
// SCREEN 1: ONBOARDING & AUTH FLOWS
// ============================================================================

export const OnboardingScreen = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(null); // 'student', 'teacher', 'parent'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    subject: '',
    school: '',
  });

  const slides = [
    {
      icon: '📸',
      title: 'صوّر إجاباتك',
      description: 'التقط صورة لإجابة امتحانك بسهولة',
      color: 'from-blue-600 to-blue-400'
    },
    {
      icon: '🤖',
      title: 'تقييم ذكي',
      description: 'احصل على تقييم دقيق من الذكاء الاصطناعي',
      color: 'from-emerald-600 to-emerald-400'
    },
    {
      icon: '📊',
      title: 'تتبع التقدم',
      description: 'راقب تحسنك بأرقام ورسوم بيانية',
      color: 'from-orange-600 to-orange-400'
    },
    {
      icon: '🏆',
      title: 'حقق أحلامك',
      description: 'استعد للبكالوريا بكل ثقة',
      color: 'from-purple-600 to-purple-400'
    }
  ];

  if (step <= 4) {
    const slide = slides[step - 1];
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex flex-col">
        {/* Skip Button */}
        <div className="flex justify-between items-center p-6">
          <h1 className="text-white font-bold text-xl">الميزان</h1>
          {step < 4 && (
            <button
              onClick={() => setStep(5)}
              className="text-gray-400 hover:text-white transition"
            >
              تخطي
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className={`bg-gradient-to-br ${slide.color} rounded-3xl w-48 h-48 flex items-center justify-center mb-8 shadow-2xl`}>
            <span className="text-7xl">{slide.icon}</span>
          </div>

          <h2 className="text-white text-3xl font-bold text-center mb-4">
            {slide.title}
          </h2>
          <p className="text-gray-400 text-center text-lg mb-12">
            {slide.description}
          </p>

          {/* Dots */}
          <div className="flex gap-2 mb-12">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? 'bg-white w-8' : 'bg-gray-600 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="p-6 space-y-3">
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-100 transition flex items-center justify-center gap-2"
            >
              التالي
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              onClick={() => setStep(5)}
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-4 rounded-xl hover:shadow-lg transition"
            >
              ابدأ الآن
            </button>
          )}
        </div>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🧠</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">الميزان</h1>
            <p className="text-gray-600 mt-2">من أنت؟</p>
          </div>

          {/* User Type Selection */}
          <div className="space-y-3">
            <button
              onClick={() => setUserType('student')}
              className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${
                userType === 'student'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <Book size={24} className={userType === 'student' ? 'text-blue-600' : 'text-gray-600'} />
              <div className="text-left">
                <p className="font-bold text-gray-900">طالب</p>
                <p className="text-sm text-gray-600">أقيّم إجاباتي</p>
              </div>
            </button>

            <button
              onClick={() => setUserType('teacher')}
              className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${
                userType === 'teacher'
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-300'
              }`}
            >
              <Globe size={24} className={userType === 'teacher' ? 'text-emerald-600' : 'text-gray-600'} />
              <div className="text-left">
                <p className="font-bold text-gray-900">معلم</p>
                <p className="text-sm text-gray-600">أراقب طلابي</p>
              </div>
            </button>

            <button
              onClick={() => setUserType('parent')}
              className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${
                userType === 'parent'
                  ? 'border-orange-600 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <Users size={24} className={userType === 'parent' ? 'text-orange-600' : 'text-gray-600'} />
              <div className="text-left">
                <p className="font-bold text-gray-900">ولي أمر</p>
                <p className="text-sm text-gray-600">أتابع ابني</p>
              </div>
            </button>
          </div>

          {userType && (
            <button
              onClick={() => onComplete(userType)}
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-4 rounded-xl hover:shadow-lg transition mt-8"
            >
              تابع
            </button>
          )}
        </div>
      </div>
    );
  }
};

// ============================================================================
// SCREEN 2: TEACHER DASHBOARD
// ============================================================================

export const TeacherDashboard = () => {
  const [selectedClass, setSelectedClass] = useState('علم1');
  const [viewMode, setViewMode] = useState('overview'); // overview, students, assignments

  const classData = {
    'علم1': {
      totalStudents: 45,
      activeStudents: 42,
      averageScore: 13.8,
      submissions: 234,
      trend: '+5%'
    },
    'علم2': {
      totalStudents: 43,
      activeStudents: 38,
      averageScore: 12.5,
      submissions: 201,
      trend: '+2%'
    }
  };

  const students = [
    { name: 'محمد علي', score: 16.5, trend: '↑', rank: 1, submissions: 15 },
    { name: 'فاطمة أحمد', score: 15.2, trend: '↑', rank: 2, submissions: 14 },
    { name: 'علي محمد', score: 14.8, trend: '→', rank: 3, submissions: 12 },
    { name: 'نور حسن', score: 13.5, trend: '↓', rank: 4, submissions: 10 },
    { name: 'سارة يوسف', score: 12.3, trend: '↑', rank: 5, submissions: 8 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">لوحة المعلم</h1>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Bell size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Class Selector */}
        <div className="flex gap-2 overflow-x-auto">
          {['علم1', 'علم2'].map(cls => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                selectedClass === cls
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">عدد الطلاب</p>
            <p className="text-2xl font-bold text-gray-900">{classData[selectedClass].totalStudents}</p>
            <p className="text-xs text-emerald-600 mt-1">نشطون: {classData[selectedClass].activeStudents}</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">متوسط الدرجات</p>
            <p className="text-2xl font-bold text-gray-900">{classData[selectedClass].averageScore}</p>
            <p className="text-xs text-emerald-600 mt-1">{classData[selectedClass].trend} من الأسبوع الماضي</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">الإجابات المُقيّمة</p>
            <p className="text-2xl font-bold text-gray-900">{classData[selectedClass].submissions}</p>
            <p className="text-xs text-blue-600 mt-1">في هذا الشهر</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">المواد الضعيفة</p>
            <p className="text-2xl font-bold text-gray-900">الوراثة</p>
            <p className="text-xs text-orange-600 mt-1">متوسط: 11.5</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-200">
          {['overview', 'students', 'assignments'].map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                viewMode === mode
                  ? 'text-blue-600 border-b-blue-600'
                  : 'text-gray-600 border-b-transparent hover:text-gray-900'
              }`}
            >
              {mode === 'overview' && 'نظرة عامة'}
              {mode === 'students' && 'الطلاب'}
              {mode === 'assignments' && 'الواجبات'}
            </button>
          ))}
        </div>

        {/* Students Table */}
        {viewMode === 'students' && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-right px-6 py-3 font-semibold text-gray-900">الطالب</th>
                    <th className="text-right px-6 py-3 font-semibold text-gray-900">الدرجة</th>
                    <th className="text-right px-6 py-3 font-semibold text-gray-900">الاتجاه</th>
                    <th className="text-right px-6 py-3 font-semibold text-gray-900">الترتيب</th>
                    <th className="text-right px-6 py-3 font-semibold text-gray-900">الإجابات</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-gray-900 font-medium">{student.name}</td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-bold text-gray-900">{student.score}</span>
                        <span className="text-gray-600">/20</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={student.trend === '↑' ? 'text-emerald-600' : student.trend === '↓' ? 'text-red-600' : 'text-gray-600'}>
                          {student.trend}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                          <Medal size={14} />
                          #{student.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{student.submissions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2">
            <Plus size={20} />
            إرسال واجب
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2">
            <Download size={20} />
            تقرير الفصل
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 3: PARENT DASHBOARD
// ============================================================================

export const ParentDashboard = () => {
  const [childIndex, setChildIndex] = useState(0);

  const children = [
    {
      name: 'محمد علي',
      grade: 11,
      averageScore: 14.5,
      prediction: 14.8,
      trend: '+1.2',
      weakAreas: ['الوراثة', 'الميكانيكا'],
      lastUpdate: 'قبل 2 ساعة',
      submissions: 23
    },
    {
      name: 'فاطمة علي',
      grade: 10,
      averageScore: 13.2,
      prediction: 13.5,
      trend: '+0.8',
      weakAreas: ['الكيمياء العضوية'],
      lastUpdate: 'قبل 4 ساعات',
      submissions: 18
    }
  ];

  const child = children[childIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">متابعة الأطفال</h1>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Settings size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Child Selector */}
        <div className="flex gap-2">
          {children.map((c, idx) => (
            <button
              key={idx}
              onClick={() => setChildIndex(idx)}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition ${
                childIndex === idx
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-2xl mx-auto space-y-6">
        {/* Child Info Card */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">{child.name}</h2>
              <p className="text-orange-100">الصف {child.grade}</p>
            </div>
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl">
              👦
            </div>
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white border-opacity-20">
            <div>
              <p className="text-orange-100 text-sm">متوسط الدرجات</p>
              <p className="text-2xl font-bold">{child.averageScore}</p>
            </div>
            <div>
              <p className="text-orange-100 text-sm">التوقع</p>
              <p className="text-2xl font-bold">{child.prediction}</p>
            </div>
            <div>
              <p className="text-orange-100 text-sm">التحسن</p>
              <p className="text-2xl font-bold text-emerald-300">{child.trend}</p>
            </div>
          </div>
        </div>

        {/* Performance Alerts */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900">تنبيهات ومعلومات</h3>
          
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-lg">
            <p className="text-emerald-900 font-medium">✅ أداء جيد</p>
            <p className="text-emerald-700 text-sm mt-1">يحافظ على متوسط 14+ دون توقف</p>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
            <p className="text-orange-900 font-medium">⚠️ مجالات تحتاج اهتماماً</p>
            <p className="text-orange-700 text-sm mt-1">الوراثة والميكانيكا بحاجة لـ 10-15 ساعة مراجعة</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <p className="text-blue-900 font-medium">📊 آخر تحديث</p>
            <p className="text-blue-700 text-sm mt-1">{child.lastUpdate}</p>
          </div>
        </div>

        {/* Weak Areas */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">المجالات الضعيفة</h3>
          <div className="space-y-3">
            {child.weakAreas.map((area, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-900">{area}</span>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  اطلب مساعدة المعلم
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
            <MessageCircle size={20} />
            تواصل مع معلمه
          </button>
          <button className="w-full bg-white border-2 border-orange-300 text-orange-600 font-bold py-4 rounded-xl hover:bg-orange-50 transition flex items-center justify-center gap-2">
            <Eye size={20} />
            عرض التفاصيل الكاملة
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 4: ANALYTICS & PROGRESS
// ============================================================================

export const AnalyticsScreen = () => {
  const [timeRange, setTimeRange] = useState('month'); // week, month, semester

  const chartData = [
    { date: 'الأسبوع 1', score: 12 },
    { date: 'الأسبوع 2', score: 12.5 },
    { date: 'الأسبوع 3', score: 13.2 },
    { date: 'الأسبوع 4', score: 14.1 },
    { date: 'الأسبوع 5', score: 13.8 },
    { date: 'الأسبوع 6', score: 14.5 },
  ];

  const subjectData = [
    { name: 'العلوم الطبيعية', score: 15.2, trend: '↑' },
    { name: 'الفيزياء', score: 14.8, trend: '→' },
    { name: 'الكيمياء', score: 13.5, trend: '↑' },
    { name: 'الوراثة', score: 12.1, trend: '↓' },
    { name: 'الرياضيات', score: 14.2, trend: '↑' },
    { name: 'الفلسفة', score: 13.9, trend: '→' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">إحصائيات التقدم</h1>

        {/* Time Range Filter */}
        <div className="flex gap-2">
          {['week', 'month', 'semester'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {range === 'week' && 'أسبوع'}
              {range === 'month' && 'شهر'}
              {range === 'semester' && 'فصل'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-4xl mx-auto space-y-6">
        {/* Score Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-6">تطور الدرجات</h2>

          <div className="space-y-4">
            {chartData.map((point, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <span className="w-20 text-sm font-medium text-gray-600">{point.date}</span>
                <div className="flex-1">
                  <div className="h-8 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all"
                      style={{ width: `${(point.score / 20) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="w-12 text-right text-sm font-bold text-gray-900">{point.score}/20</span>
              </div>
            ))}
          </div>

          {/* Trend Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">متوسط التطور</span>
              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                <ArrowUp size={20} />
                +2.5 نقطة
              </div>
            </div>
          </div>
        </div>

        {/* Subject Performance */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-6">أداء المواد</h2>

          <div className="space-y-3">
            {subjectData.map((subject, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900">{subject.name}</p>
                    <p className={`text-lg font-bold ${
                      subject.trend === '↑' ? 'text-emerald-600' : subject.trend === '↓' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {subject.score}
                    </p>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        subject.score >= 14
                          ? 'bg-emerald-500'
                          : subject.score >= 12
                          ? 'bg-blue-500'
                          : 'bg-orange-500'
                      }`}
                      style={{ width: `${(subject.score / 20) * 100}%` }}
                    />
                  </div>
                </div>
                <span className={`text-xl font-bold ${
                  subject.trend === '↑' ? 'text-emerald-600' : subject.trend === '↓' ? 'text-red-600' : 'text-gray-400'
                }`}>
                  {subject.trend}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Goals & Targets */}
        <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl border-2 border-blue-200 p-6">
          <h2 className="font-bold text-gray-900 mb-4">الأهداف المقترحة</h2>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
              <Lightbulb size={20} className="text-orange-600 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">رفع درجة الوراثة</p>
                <p className="text-sm text-gray-600">من 12.1 إلى 14+ (12 ساعة مركزة)</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
              <Target size={20} className="text-emerald-600 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">المتوسط الكلي 15+</p>
                <p className="text-sm text-gray-600">قابل للتحقيق في 4 أسابيع</p>
              </div>
            </div>
          </div>
        </div>

        {/* Export & Share */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white border-2 border-blue-300 text-blue-600 font-bold py-3 rounded-xl hover:bg-blue-50 transition flex items-center justify-center gap-2">
            <Download size={20} />
            تحميل التقرير
          </button>
          <button className="bg-white border-2 border-gray-300 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-50 transition flex items-center justify-center gap-2">
            <Share2 size={20} />
            مشاركة مع الأهل
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 5: AI TUTOR CHAT
// ============================================================================

export const AiTutorChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'tutor',
      text: 'السلام عليكم! 👋 أنا معلمك الذكي. كيف يمكنني مساعدتك اليوم؟'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'student',
        text: input
      }]);

      // Simulate tutor response
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          sender: 'tutor',
          text: 'شرح ممتاز! 💡 دعني أساعدك بمثال أوضح...'
        }]);
      }, 1000);

      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">المعلم الذكي</h1>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Settings size={20} className="text-gray-600" />
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-1">متاح 24/7 للإجابة على أسئلتك</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'student' ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl ${
                message.sender === 'student'
                  ? 'bg-blue-100 text-gray-900 rounded-bl-none'
                  : 'bg-emerald-600 text-white rounded-br-none'
              }`}
            >
              <p>{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.sender === 'student' ? 'text-gray-600' : 'text-emerald-100'
              }`}>
                {new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Questions */}
      <div className="px-6 py-4 border-t border-gray-200 space-y-3">
        <p className="text-sm text-gray-600 font-medium">أسئلة سريعة:</p>
        <div className="flex gap-2 flex-wrap">
          {['شرح الوراثة', 'أمثلة الانقسام', 'الفرق بين الجين والأليل'].map((q, idx) => (
            <button
              key={idx}
              onClick={() => setInput(q)}
              className="px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white px-6 py-4">
        <div className="flex gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <Paperclip size={20} className="text-gray-600" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل معلمك الذكي..."
            className="flex-1 bg-gray-100 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            onClick={handleSend}
            className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 6: COMMUNITY & LEADERBOARD
// ============================================================================

export const CommunityScreen = () => {
  const [activeTab, setActiveTab] = useState('leaderboard'); // leaderboard, friends, posts

  const leaderboard = [
    { rank: 1, name: 'محمد علي', score: 18.5, school: 'ثانوية النور' },
    { rank: 2, name: 'فاطمة أحمد', score: 18.2, school: 'ثانوية الزهراء' },
    { rank: 3, name: 'علي محمد', score: 17.8, school: 'ثانوية النجاح' },
    { rank: 4, name: 'نور حسن', score: 17.5, school: 'ثانوية الفلاح' },
    { rank: 5, name: 'سارة يوسف', score: 17.1, school: 'ثانوية الأمل' },
  ];

  const friends = [
    { name: 'أحمد', score: 15.2, status: 'نشط الآن' },
    { name: 'ليلى', score: 14.8, status: 'قبل ساعة' },
    { name: 'زيد', score: 14.5, status: 'قبل يومين' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">المجتمع</h1>

        {/* Tabs */}
        <div className="flex gap-2">
          {['leaderboard', 'friends', 'posts'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === tab
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab === 'leaderboard' && '🏆 الترتيب'}
              {tab === 'friends' && '👥 الأصدقاء'}
              {tab === 'posts' && '📝 المنشورات'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 max-w-2xl mx-auto space-y-6">
        {activeTab === 'leaderboard' && (
          <div className="space-y-3">
            {leaderboard.map((student, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      idx === 0 ? 'bg-amber-400 text-white' :
                      idx === 1 ? 'bg-gray-400 text-white' :
                      idx === 2 ? 'bg-amber-700 text-white' :
                      'bg-gray-200 text-gray-700'
                    }`}>
                      {student.rank}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.school}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{student.score}</p>
                    <p className="text-xs text-gray-600">/20</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'friends' && (
          <div className="space-y-3">
            {friends.map((friend, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{friend.name}</p>
                    <p className="text-xs text-emerald-600">{friend.status}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="text-lg font-bold text-gray-900">{friend.score}</p>
                      <p className="text-xs text-gray-600">/20</p>
                    </div>
                    <button className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition">
                      تحدث
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button className="w-full border-2 border-dashed border-gray-300 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-50 transition">
              + إضافة صديق
            </button>
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                  M
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">محمد علي</p>
                  <p className="text-sm text-gray-600">قبل ساعة</p>
                </div>
              </div>

              <p className="mt-3 text-gray-900">استطعت أحسّن درجة الوراثة من 12 إلى 15! 🎉 شكراً الميزان</p>
              <div className="mt-3 flex gap-2">
                <button className="flex items-center gap-1 text-gray-600 hover:text-red-600 transition">
                  <Heart size={18} />
                  124
                </button>
                <button className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition">
                  <MessageCircle size={18} />
                  23
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN EXPORT
// ============================================================================

export default function AdvancedScreens() {
  const [screen, setScreen] = useState('community'); // Choose which screen to demo

  return (
    <div>
      {screen === 'onboarding' && <OnboardingScreen onComplete={() => setScreen('dashboard')} />}
      {screen === 'teacher' && <TeacherDashboard />}
      {screen === 'parent' && <ParentDashboard />}
      {screen === 'analytics' && <AnalyticsScreen />}
      {screen === 'tutor' && <AiTutorChat />}
      {screen === 'community' && <CommunityScreen />}

      {/* Debug: Screen Switcher */}
      <div className="fixed bottom-6 right-6 z-[999] bg-white rounded-lg shadow-2xl border border-gray-200">
        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
          <p className="font-bold text-gray-900 text-sm">اختر الشاشة:</p>
          {[
            { id: 'onboarding', label: '🎯 Onboarding' },
            { id: 'teacher', label: '👨‍🏫 Teacher' },
            { id: 'parent', label: '👨‍👩‍👧 Parent' },
            { id: 'analytics', label: '📊 Analytics' },
            { id: 'tutor', label: '🤖 AI Tutor' },
            { id: 'community', label: '🌍 Community' }
          ].map(s => (
            <button
              key={s.id}
              onClick={() => setScreen(s.id)}
              className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition ${
                screen === s.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
