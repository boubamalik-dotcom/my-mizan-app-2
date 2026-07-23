import React, { useState } from 'react';
import {
  Bell,
  Settings,
  User,
  Lock,
  HelpCircle,
  LogOut,
  Moon,
  Volume2,
  Wifi,
  Download,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info,
  Smartphone,
  Globe,
  Trash2,
  Eye,
  EyeOff,
  Save,
  Mail,
  Phone,
  MapPin,
  Award,
  BarChart3,
  FileText,
  ExternalLink,
  ArrowRight,
  X
} from 'lucide-react';

// ============================================================================
// SCREEN 1: USER PROFILE
// ============================================================================

export const ProfileScreen = () => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: 'محمد علي',
    email: 'mohammad.ali@example.com',
    phone: '+213612345678',
    school: 'ثانوية النور',
    class: '11 علوم تجريبية',
    bio: 'طالب مجتهد وطموح 🎓'
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-8 relative">
        <button className="absolute top-6 right-6 p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
          <X size={24} />
        </button>

        {/* Profile Picture & Basic Info */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg">
            👨‍🎓
          </div>
          <div>
            <h1 className="text-2xl font-bold">{formData.name}</h1>
            <p className="text-blue-100">{formData.school}</p>
            <p className="text-blue-200 text-sm">{formData.class}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur">
            <p className="text-xs text-blue-100">الإجابات</p>
            <p className="text-xl font-bold">23</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur">
            <p className="text-xs text-blue-100">المتوسط</p>
            <p className="text-xl font-bold">14.2</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur">
            <p className="text-xs text-blue-100">الترتيب</p>
            <p className="text-xl font-bold">#5</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-2xl mx-auto space-y-6">
        {/* Profile Info Cards */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900 text-lg">معلوماتك الشخصية</h2>

          {editMode ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              {[
                { label: 'الاسم الكامل', key: 'name', icon: User },
                { label: 'البريد الإلكتروني', key: 'email', icon: Mail },
                { label: 'رقم الهاتف', key: 'phone', icon: Phone },
                { label: 'المدرسة', key: 'school', icon: Globe },
                { label: 'الصف والشعبة', key: 'class', icon: FileText }
              ].map((field, idx) => {
                const Icon = field.icon;
                return (
                  <div key={idx}>
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                      <Icon size={16} />
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={formData[field.key]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    />
                  </div>
                );
              })}

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button
                  onClick={() => setEditMode(false)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  حفظ
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded-lg transition"
                >
                  إلغاء
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {[
                { label: 'الاسم', value: formData.name, icon: User },
                { label: 'البريد', value: formData.email, icon: Mail },
                { label: 'الهاتف', value: formData.phone, icon: Phone },
                { label: 'المدرسة', value: formData.school, icon: Globe },
                { label: 'الصف', value: formData.class, icon: FileText }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-white rounded-lg p-4 flex items-center justify-between hover:shadow-md transition">
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">{item.label}</p>
                        <p className="font-medium text-gray-900">{item.value}</p>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bio Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="text-sm font-medium text-gray-700 mb-2 block">نبذة شخصية</label>
          {editMode ? (
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
              rows="4"
            />
          ) : (
            <p className="text-gray-700">{formData.bio}</p>
          )}
        </div>

        {/* Edit Button */}
        {!editMode && (
          <button
            onClick={() => setEditMode(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition"
          >
            تعديل الملف الشخصي
          </button>
        )}

        {/* Achievement Badges */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">الإنجازات</h3>
          <div className="grid grid-cols-4 gap-3">
            {['🏆', '⭐', '🔥', '💪', '🎯', '📈', '✨', '🚀'].map((emoji, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-100 to-emerald-100 rounded-lg p-4 flex items-center justify-center text-2xl hover:shadow-md transition cursor-pointer"
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 2: SETTINGS
// ============================================================================

export const SettingsScreen = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    emailAlerts: false,
    offlineMode: false,
    soundEnabled: true,
    language: 'ar',
    dataUsage: 'optimized'
  });

  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const SettingToggle = ({ label, description, value, onChange }) => (
    <div className="bg-white rounded-lg p-4 flex items-center justify-between hover:shadow-md transition border border-gray-200">
      <div>
        <p className="font-medium text-gray-900">{label}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative w-14 h-8 rounded-full transition ${
          value ? 'bg-emerald-500' : 'bg-gray-300'
        }`}
      >
        <div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
            value ? 'right-1' : 'right-7'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-gray-900">الإعدادات</h1>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-2xl mx-auto space-y-6">
        {/* Display Settings */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">المظهر والعرض</h2>
          <SettingToggle
            label="الوضع الليلي"
            description="تقليل إجهاد العيون في الظلام"
            value={settings.darkMode}
            onChange={() => toggleSetting('darkMode')}
          />
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <label className="font-medium text-gray-900 block mb-2">اللغة</label>
            <select
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            >
              <option value="ar">العربية</option>
              <option value="fr">الفرنسية</option>
              <option value="en">الإنجليزية</option>
            </select>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">التنبيهات</h2>
          <SettingToggle
            label="تنبيهات التطبيق"
            description="تنبيهات في التطبيق عند توفر نتائج جديدة"
            value={settings.notifications}
            onChange={() => toggleSetting('notifications')}
          />
          <SettingToggle
            label="تنبيهات البريد الإلكتروني"
            description="إرسال تقارير أسبوعية إلى بريدك"
            value={settings.emailAlerts}
            onChange={() => toggleSetting('emailAlerts')}
          />
          <SettingToggle
            label="أصوات التنبيهات"
            description="تشغيل صوت عند وصول تنبيه"
            value={settings.soundEnabled}
            onChange={() => toggleSetting('soundEnabled')}
          />
        </div>

        {/* Data & Storage */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">البيانات والتخزين</h2>
          <SettingToggle
            label="الوضع غير المتصل"
            description="استخدام البيانات المحفوظة بدون إنترنت"
            value={settings.offlineMode}
            onChange={() => toggleSetting('offlineMode')}
          />
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <label className="font-medium text-gray-900 block mb-2">استخدام البيانات</label>
            <select
              value={settings.dataUsage}
              onChange={(e) => setSettings({ ...settings, dataUsage: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            >
              <option value="low">منخفض (صور ضغوطة)</option>
              <option value="optimized">متوازن (موصى به)</option>
              <option value="high">عالي (جودة أفضل)</option>
            </select>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <p className="font-medium text-gray-900">مساحة التخزين</p>
              <p className="text-sm text-gray-600">245 MB من 1 GB</p>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-emerald-500" style={{ width: '24.5%' }} />
            </div>
            <button className="mt-3 text-sm text-red-600 hover:text-red-700 font-medium">
              مسح البيانات المحفوظة
            </button>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">الخصوصية والأمان</h2>
          <button className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock size={20} className="text-blue-600" />
              <div className="text-left">
                <p className="font-medium text-gray-900">تغيير كلمة المرور</p>
                <p className="text-sm text-gray-600">تحديث كلمة مرور حسابك</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          <button className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Eye size={20} className="text-emerald-600" />
              <div className="text-left">
                <p className="font-medium text-gray-900">سياسة الخصوصية</p>
                <p className="text-sm text-gray-600">اطلع على سياستنا</p>
              </div>
            </div>
            <ExternalLink size={20} className="text-gray-400" />
          </button>

          <button className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText size={20} className="text-orange-600" />
              <div className="text-left">
                <p className="font-medium text-gray-900">شروط الخدمة</p>
                <p className="text-sm text-gray-600">اطلع على الشروط</p>
              </div>
            </div>
            <ExternalLink size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Logout */}
        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2">
          <LogOut size={20} />
          تسجيل الخروج
        </button>

        {/* Version Info */}
        <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-600">
          <p>الإصدار 1.0.0</p>
          <p className="text-xs mt-1">آخر تحديث: يناير 2024</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 3: NOTIFICATIONS
// ============================================================================

export const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'تقييم جديد',
      message: 'تم تقييم إجابتك بنجاح! درجتك: 15/20',
      time: 'قبل 2 ساعة',
      icon: '✅'
    },
    {
      id: 2,
      type: 'info',
      title: 'تحسّن ملاحظ',
      message: 'تحسنت درجتك في الوراثة +2 نقطة',
      time: 'قبل 5 ساعات',
      icon: '📈'
    },
    {
      id: 3,
      type: 'warning',
      title: 'تنبيه التعب',
      message: 'أنت تتعب، خذ فترة راحة 15 دقيقة',
      time: 'قبل 8 ساعات',
      icon: '⚠️'
    },
    {
      id: 4,
      type: 'info',
      title: 'واجب جديد',
      message: 'أضاف المعلم واجباً جديداً في الكيمياء',
      time: 'أمس',
      icon: '📚'
    },
    {
      id: 5,
      type: 'success',
      title: 'إنجاز!',
      message: 'دخلت أفضل 10 طلاب في المدرسة 🏆',
      time: 'أمس',
      icon: '🏆'
    }
  ]);

  const getNotificationColors = (type) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200 text-emerald-900';
      case 'warning':
        return 'bg-orange-50 border-orange-200 text-orange-900';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-900';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-900';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">التنبيهات</h1>
        {notifications.length > 0 && (
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            مسح الكل
          </button>
        )}
      </div>

      {/* Notifications */}
      <div className="px-6 py-6 max-w-2xl mx-auto space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">لا توجد تنبيهات جديدة</p>
          </div>
        ) : (
          notifications.map(notif => (
            <div
              key={notif.id}
              className={`rounded-xl border p-4 hover:shadow-md transition cursor-pointer ${getNotificationColors(notif.type)}`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{notif.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold">{notif.title}</p>
                  <p className="text-sm opacity-90 mt-1">{notif.message}</p>
                  <p className="text-xs opacity-75 mt-2">{notif.time}</p>
                </div>
                <button className="flex-shrink-0 p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition">
                  <X size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SCREEN 4: HELP & SUPPORT
// ============================================================================

export const HelpSupportScreen = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      q: 'كيف أصور إجابتي بشكل صحيح؟',
      a: 'تأكد من أن الإضاءة كافية والخط واضح. ضع الورقة بشكل مستقيم والتقط صورة عالية الجودة. سيطلب التطبيق تأكيد الكلمات الغامضة.'
    },
    {
      id: 2,
      q: 'لماذا تختلف درجاتي عن المعلم؟',
      a: 'معايير الميزان مبنية على الباريم الرسمي. قد تختلف قليلاً عن تقدير المعلم الشخصي، لكنها تعكس معيار موحد وعادل.'
    },
    {
      id: 3,
      q: 'هل بيانات إجاباتي آمنة؟',
      a: 'نعم! نستخدم تشفير AES-256 وفصل كامل بين بيانات الهوية والإجابات. بيانات الهوية مشفرة وآمنة تماماً.'
    },
    {
      id: 4,
      q: 'كم مرة يمكنني تقييم إجابة؟',
      a: 'الخطة المجانية توفر 5 تقييمات شهرية. الخطة المدفوعة توفر تقييماً غير محدود بـ $8 كل 3 أشهر.'
    },
    {
      id: 5,
      q: 'كيف أتواصل مع المعلم؟',
      a: 'انقر على "اسأل المعلم" في شاشة النتائج أو انتقل إلى المعلم الذكي في الصفحة الرئيسية. معلمك سيرد خلال 24 ساعة.'
    },
    {
      id: 6,
      q: 'هل يمكن حذف إجاباتي؟',
      a: 'نعم، يمكنك حذف أي إجابة من قائمة الإجابات السابقة. سيتم حذفها تماماً من نظامنا.'
    }
  ];

  const contactOptions = [
    { icon: '📧', title: 'البريد الإلكتروني', value: 'support@mizan.app', action: 'البريد' },
    { icon: '💬', title: 'الواتس آب', value: '+213 612 345 678', action: 'فتح الواتس' },
    { icon: '🤖', title: 'المساعد الذكي', value: '24/7 متاح', action: 'فتح الدردشة' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-gray-900">المساعدة والدعم</h1>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-2xl mx-auto space-y-8">
        {/* Quick Links */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">طرق التواصل</h2>
          <div className="space-y-3">
            {contactOptions.map((option, idx) => (
              <button
                key={idx}
                className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="text-2xl">{option.icon}</span>
                  <div>
                    <p className="font-medium text-gray-900">{option.title}</p>
                    <p className="text-sm text-gray-600">{option.value}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">الأسئلة الشائعة</h2>
          <div className="space-y-2">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                  className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition text-left"
                >
                  <p className="font-medium text-gray-900 pr-4">{faq.q}</p>
                  <ChevronRight
                    size={20}
                    className={`text-gray-400 flex-shrink-0 transition ${
                      openFAQ === faq.id ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {openFAQ === faq.id && (
                  <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tutorials */}
        <div className="space-y-3">
          <h2 className="font-bold text-gray-900">فيديوهات تعليمية</h2>
          <div className="space-y-2">
            {[
              'كيفية التقاط صورة جيدة',
              'فهم نظام التقييم الخماسي',
              'استخدام المعلم الذكي',
              'متابعة التقدم'
            ].map((video, idx) => (
              <button
                key={idx}
                className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">▶</span>
                  </div>
                  <p className="font-medium text-gray-900">{video}</p>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Report Bug */}
        <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
          <AlertCircle size={20} />
          إبلاغ عن خطأ أو مشكلة
        </button>

        {/* Version Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center space-y-2">
          <p className="font-bold text-gray-900">الميزان v1.0.0</p>
          <p className="text-sm text-gray-600">
            شكراً لاستخدامك الميزان! نحن نعمل بجد على تحسين الخدمة.
          </p>
          <p className="text-xs text-gray-500 mt-4">
            © 2024 Al-Mizan. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN EXPORT
// ============================================================================

export default function MobileScreens() {
  const [screen, setScreen] = useState('profile');

  return (
    <div>
      {screen === 'profile' && <ProfileScreen />}
      {screen === 'settings' && <SettingsScreen />}
      {screen === 'notifications' && <NotificationsScreen />}
      {screen === 'help' && <HelpSupportScreen />}

      {/* Debug: Screen Switcher */}
      <div className="fixed bottom-6 left-6 z-[999] bg-white rounded-lg shadow-2xl border border-gray-200">
        <div className="p-4 space-y-2">
          <p className="font-bold text-gray-900 text-sm">اختر الشاشة:</p>
          {[
            { id: 'profile', label: '👤 Profile' },
            { id: 'settings', label: '⚙️ Settings' },
            { id: 'notifications', label: '🔔 Notifications' },
            { id: 'help', label: '❓ Help' }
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
