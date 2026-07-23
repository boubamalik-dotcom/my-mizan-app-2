import React, { useState, useEffect } from 'react';
import {
  Camera,
  Zap,
  Share2,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Target,
  TrendingUp,
  Award,
  BookOpen,
  Brain,
  MessageCircle,
  RotateCcw,
  Home,
  Menu,
  X
} from 'lucide-react';

const AlMizanApp = () => {
  const [screen, setScreen] = useState('dashboard'); // dashboard, scanning, results
  const [fatigueLevel, setFatigueLevel] = useState('green'); // green, orange, red
  const [scanProgress, setScanProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('linguistic');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simulate scan progress
  useEffect(() => {
    if (screen === 'scanning' && scanProgress < 100) {
      const timer = setTimeout(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            setTimeout(() => setScreen('results'), 1500);
            return 100;
          }
          return prev + Math.random() * 25;
        });
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [screen, scanProgress]);

  // Simulate fatigue level changes
  useEffect(() => {
    const fatigueTimer = setInterval(() => {
      const levels = ['green', 'orange', 'red'];
      setFatigueLevel(levels[Math.floor(Math.random() * 3)]);
    }, 4000);
    return () => clearInterval(fatigueTimer);
  }, []);

  // Get colors based on state
  const getFatigueColor = () => {
    switch (fatigueLevel) {
      case 'green':
        return { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-700', icon: '✅' };
      case 'orange':
        return { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-700', icon: '⚠️' };
      case 'red':
        return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', icon: '🔴' };
      default:
        return { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-700', icon: '✅' };
    }
  };

  const getFatigueMessage = () => {
    switch (fatigueLevel) {
      case 'green':
        return { title: 'ممتاز', message: 'أنت في حالة تركيز عالية، استمر!' };
      case 'orange':
        return { title: 'متوسط', message: 'أنت تتعب قليلاً، خذ فترة راحة 15 دقيقة' };
      case 'red':
        return { title: 'محترق ذهنياً', message: 'توقف عن الدراسة اليوم، استرح وعود غداً' };
      default:
        return { title: 'ممتاز', message: 'أنت في حالة تركيز عالية، استمر!' };
    }
  };

  // SCREEN 1: DASHBOARD
  const DashboardScreen = () => {
    const fatigueColors = getFatigueColor();
    const fatigueMsg = getFatigueMessage();

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">الميزان</h1>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-2">
            <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">الرئيسية</button>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">الإحصائيات</button>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">الإعدادات</button>
          </div>
        )}

        {/* Main Content */}
        <div className="px-4 md:px-6 py-8 max-w-2xl mx-auto space-y-6">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">مرحباً محمد! 👋</h2>
            <p className="text-gray-600">استعد لتقييم إجاباتك بذكاء اصطناعي متقدم</p>
          </div>

          {/* Bio-Feedback Widget (Cognitive Fatigue Battery) */}
          <div className={`p-6 rounded-2xl border-2 transition-all ${fatigueColors.bg} ${fatigueColors.border}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{fatigueColors.icon}</div>
                <div>
                  <h3 className={`font-bold text-lg ${fatigueColors.text}`}>{fatigueMsg.title}</h3>
                  <p className={fatigueColors.text}>{fatigueMsg.message}</p>
                </div>
              </div>
              <Zap className={`w-6 h-6 ${fatigueColors.text}`} />
            </div>

            {/* Battery Visualization */}
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <p className="text-sm font-medium text-gray-700">مستوى الطاقة العقلية</p>
                <span className={`text-sm font-bold ${fatigueColors.text}`}>
                  {fatigueLevel === 'green' ? '90%' : fatigueLevel === 'orange' ? '50%' : '15%'}
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    fatigueLevel === 'green'
                      ? 'bg-emerald-500 w-[90%]'
                      : fatigueLevel === 'orange'
                      ? 'bg-orange-500 w-[50%]'
                      : 'bg-red-500 w-[15%]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-gray-600">متوسط درجاتك</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">14.2/20</p>
              <p className="text-xs text-emerald-600 mt-1">↑ +0.8 من الأسبوع الماضي</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <p className="text-sm text-gray-600">توقع البكالوريا</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">14.5/20</p>
              <p className="text-xs text-blue-600 mt-1">دقة التوقع: 95%</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-orange-600" />
                <p className="text-sm text-gray-600">إجاباتك</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">23</p>
              <p className="text-xs text-gray-500 mt-1">في هذا الشهر</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <p className="text-sm text-gray-600">مادتك الضعيفة</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">الوراثة</p>
              <p className="text-xs text-red-600 mt-1">متوسط: 12/20</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-bold text-gray-900 mb-4">آخر التقييمات</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">العلوم الطبيعية - السؤال 3</p>
                  <p className="text-sm text-gray-500">قبل 2 ساعة</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-600">15/20</p>
                  <p className="text-xs text-emerald-500">+1 من المرة السابقة</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">الفيزياء - السؤال 1</p>
                  <p className="text-sm text-gray-500">أمس</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-orange-600">13/20</p>
                  <p className="text-xs text-gray-500">-1 من المرة السابقة</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main CTA Button */}
          <button
            onClick={() => {
              setScanProgress(0);
              setScreen('scanning');
            }}
            className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
          >
            <Camera className="w-6 h-6" />
            صوّر إجابتك الآن
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Secondary CTAs */}
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white border-2 border-blue-200 text-blue-600 font-semibold py-3 px-4 rounded-xl hover:bg-blue-50 transition">
              <BookOpen className="w-5 h-5 mx-auto mb-2" />
              تمارين إضافية
            </button>
            <button className="bg-white border-2 border-emerald-200 text-emerald-600 font-semibold py-3 px-4 rounded-xl hover:bg-emerald-50 transition">
              <TrendingUp className="w-5 h-5 mx-auto mb-2" />
              إحصائيات التقدم
            </button>
          </div>
        </div>
      </div>
    );
  };

  // SCREEN 2: SCANNING/PROCESSING
  const ScanningScreen = () => {
    const layers = [
      { name: 'معالجة الصورة', icon: '📸', progress: scanProgress > 15 ? 100 : scanProgress * 6.67 },
      { name: 'قراءة النص', icon: '📝', progress: scanProgress > 30 ? 100 : Math.max(0, (scanProgress - 15) * 6.67) },
      { name: 'تحليل لغوي', icon: '🔍', progress: scanProgress > 50 ? 100 : Math.max(0, (scanProgress - 30) * 5) },
      { name: 'تقييم منطقي', icon: '⚙️', progress: scanProgress > 75 ? 100 : Math.max(0, (scanProgress - 50) * 4) },
      { name: 'توليد التقرير', icon: '📊', progress: scanProgress > 90 ? 100 : Math.max(0, (scanProgress - 75) * 6.67) }
    ];

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-400 flex flex-col items-center justify-center px-6">
        {/* Animated Loader */}
        <div className="relative w-32 h-32 mb-12">
          <div className="absolute inset-0 rounded-full border-4 border-white border-opacity-30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-white border-t-white animate-spin"
            style={{
              borderTopColor: 'white',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
              borderLeftColor: 'transparent'
            }}>
          </div>
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white to-blue-100 flex items-center justify-center">
            <span className="text-4xl">📸</span>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="w-full max-w-sm mb-12">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-bold text-lg">جاري المعالجة...</h2>
            <span className="text-white font-bold text-lg">{Math.round(scanProgress)}%</span>
          </div>
          <div className="w-full h-3 bg-white bg-opacity-30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>

        {/* 5-Layer Processing Visualization */}
        <div className="w-full max-w-sm space-y-3 mb-12">
          {layers.map((layer, idx) => (
            <div key={idx} className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-4 border border-white border-opacity-20">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{layer.icon}</span>
                <span className="text-white font-medium flex-1">{layer.name}</span>
                {layer.progress === 100 && <CheckCircle className="w-5 h-5 text-emerald-300" />}
              </div>
              <div className="w-full h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    layer.progress === 100 ? 'bg-emerald-400' : 'bg-white'
                  }`}
                  style={{ width: `${layer.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Status Message */}
        <p className="text-white text-opacity-80 text-center text-sm">
          لا تغلق التطبيق، جاري تحليل إجابتك...
        </p>
      </div>
    );
  };

  // SCREEN 3: RESULTS
  const ResultsScreen = () => {
    const feedbackData = {
      linguistic: {
        score: 4.0,
        icon: '📝',
        title: 'تحليل لغوي',
        description: 'دقة المصطلحات والصيغ اللغوية',
        details: [
          { text: '✅ استخدمت المصطلحات العلمية بشكل صحيح', type: 'positive' },
          { text: '⚠️ حرف واحد خطأ في كلمة "الانقسام"', type: 'warning' },
          { text: '✅ البنية النحوية للجملة صحيحة', type: 'positive' }
        ]
      },
      logic: {
        score: 4.5,
        icon: '⚙️',
        title: 'تحليل منطقي',
        description: 'تسلسل الاستدلال والتحليل',
        details: [
          { text: '✅ ترتيب خطوات الاستدلال منطقي جداً', type: 'positive' },
          { text: '✅ ربطت بين المفاهيم بشكل صحيح', type: 'positive' },
          { text: '⚠️ نقص توضيح العلاقة بين الجين والأليل', type: 'warning' }
        ]
      },
      regulatory: {
        score: 4.2,
        icon: '📋',
        title: 'معايير الباريم',
        description: 'التطابق مع معايير التقييم الرسمية',
        details: [
          { text: '✅ تطابق 95% مع معايير الباريم الرسمي', type: 'positive' },
          { text: '✅ غطيت جميع العناصر الأساسية المطلوبة', type: 'positive' },
          { text: '⚠️ يمكن إضافة 1-2 مثال إضافي', type: 'warning' }
        ]
      },
      actionItems: {
        score: 3.8,
        icon: '🎯',
        title: 'خطة التحسين',
        description: 'الخطوات العملية للتطور',
        details: [
          { text: '📍 ركز على الوراثة هذا الأسبوع (12 ساعة)', type: 'action' },
          { text: '📍 حل 5 تمارين إضافية عن الانقسام', type: 'action' },
          { text: '📍 شاهد فيديو شرح الأليلات (15 دقيقة)', type: 'action' }
        ]
      }
    };

    const currentFeedback = feedbackData[activeTab];

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-24">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <h1 className="text-xl font-bold text-gray-900">نتائج التقييم</h1>
          <button
            onClick={() => {
              setScanProgress(0);
              setScreen('dashboard');
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Home className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Main Content */}
        <div className="px-4 md:px-6 py-8 max-w-2xl mx-auto space-y-6">
          {/* Grade Card */}
          <div className="bg-gradient-to-br from-blue-600 via-emerald-500 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center mb-6">
              <p className="text-white text-opacity-90 mb-2">العلوم الطبيعية - السؤال 3</p>
              <p className="text-sm text-white text-opacity-70">تقييم شامل من نظام الميزان</p>
            </div>

            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-7xl font-bold">13.5</div>
              <div>
                <div className="text-3xl text-white text-opacity-90">/20</div>
                <div className="text-sm text-white text-opacity-75 mt-1">درجة ممتازة</div>
              </div>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white border-opacity-20">
              <div className="text-center">
                <p className="text-white text-opacity-70 text-sm">التحسن</p>
                <p className="text-xl font-bold">+2.0</p>
              </div>
              <div className="text-center">
                <p className="text-white text-opacity-70 text-sm">الترتيب</p>
                <p className="text-xl font-bold">#5</p>
              </div>
              <div className="text-center">
                <p className="text-white text-opacity-70 text-sm">الثقة</p>
                <p className="text-xl font-bold">96%</p>
              </div>
            </div>
          </div>

          {/* Predicted Score */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-200 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">توقع درجتك في البكالوريا</p>
                <p className="text-3xl font-bold text-orange-600">14.8/20</p>
              </div>
              <div className="text-4xl">🎯</div>
            </div>
            <p className="text-sm text-orange-600 mt-3">دقة التوقع: 95% (بناءً على 23 إجابة)</p>
          </div>

          {/* Tabs Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200">
            {Object.entries(feedbackData).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  activeTab === key
                    ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{feedbackData[key].icon}</span>
                {feedbackData[key].title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">{currentFeedback.title}</h3>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">النقاط</p>
                    <p className="text-2xl font-bold text-gray-900">{currentFeedback.score}</p>
                  </div>
                  <div className="text-4xl">{currentFeedback.icon}</div>
                </div>
              </div>
              <p className="text-gray-600">{currentFeedback.description}</p>
            </div>

            {/* Feedback Items */}
            <div className="space-y-3 pt-4 border-t border-gray-200">
              {currentFeedback.details.map((detail, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border-l-4 ${
                    detail.type === 'positive'
                      ? 'bg-emerald-50 border-l-emerald-500 text-emerald-900'
                      : detail.type === 'warning'
                      ? 'bg-orange-50 border-l-orange-500 text-orange-900'
                      : 'bg-blue-50 border-l-blue-500 text-blue-900'
                  }`}
                >
                  {detail.text}
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl border-2 border-emerald-200 p-6 text-center space-y-3">
            <p className="font-bold text-gray-900">هل استفدت من التقييم؟</p>
            <p className="text-sm text-gray-600">شارك النتيجة مع أصدقائك وحفزهم على الاستخدام!</p>

            <button
              onClick={() => {
                alert('تم نسخ رابط المشاركة 🎉\n\nالرابط: https://mizan.app/share/STU123');
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg"
            >
              <Share2 className="w-5 h-5" />
              شارك النتيجة الآن
            </button>
          </div>

          {/* Bottom Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setScanProgress(0);
                setScreen('scanning');
              }}
              className="bg-white border-2 border-blue-300 text-blue-600 font-bold py-3 px-4 rounded-xl hover:bg-blue-50 transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              قيّم إجابة أخرى
            </button>
            <button className="bg-white border-2 border-emerald-300 text-emerald-600 font-bold py-3 px-4 rounded-xl hover:bg-emerald-50 transition flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              اسأل المعلم
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Main Render
  return (
    <div className="bg-white font-['Tajawal']">
      {screen === 'dashboard' && <DashboardScreen />}
      {screen === 'scanning' && <ScanningScreen />}
      {screen === 'results' && <ResultsScreen />}
    </div>
  );
};

export default AlMizanApp;
