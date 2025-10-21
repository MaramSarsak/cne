'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import { 
  ChevronDownIcon, 
  ChevronUpIcon,
  QuestionMarkCircleIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

export default function FAQPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userData = getUser();
    setUser(userData);
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    logout();
  };

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const faqData = [
    {
      category: 'عام',
      questions: [
        {
          question: 'ما هي منصة السياحة الميسرة في الأردن؟',
          answer: 'منصتنا مصممة لتوفير تجربة سفر شخصية وآمنة ومثيرة لذوي الإعاقة من جميع الأنواع الذين يزورون الأردن. نقدم جولات ميسرة وتوصيات شخصية ورفقاء سفر مخصصين.'
        },
        {
          question: 'كيف أحجز جولة؟',
          answer: 'يمكنك حجز الجولات من خلال قسم المواعيد. ببساطة اختر التاريخ والموقع ومتطلبات إمكانية الوصول المفضلة لديك. سيقوم نظامنا بمطابقتك مع رفيق سفر مناسب ومرافق ميسرة.'
        },
        {
          question: 'هل المنصة متاحة بلغات متعددة؟',
          answer: 'نعم، منصتنا تدعم اللغتين العربية والإنجليزية. يمكنك التبديل بين اللغات باستخدام محدد اللغة في الرأس.'
        }
      ]
    },
    {
      category: 'إمكانية الوصول',
      questions: [
        {
          question: 'ما هي ميزات إمكانية الوصول المتاحة؟',
          answer: 'نوفر مسارات ميسرة للكراسي المتحركة، أدلة صوتية، مترجمي لغة الإشارة، خرائط لمسية، واجهات عالية التباين، توافق مع قارئات الشاشة، ودعم التنقل بلوحة المفاتيح.'
        },
        {
          question: 'كيف أطلب تسهيلات إمكانية وصول محددة؟',
          answer: 'عند حجز جولة، يمكنك تحديد احتياجات إمكانية الوصول في نموذج الحجز. سيقوم نظامنا بمطابقتك تلقائياً مع المرافق والمرشدين المناسبين الذين يمكنهم تقديم الدعم المطلوب.'
        },
        {
          question: 'هل جميع المواقع ميسرة للكراسي المتحركة؟',
          answer: 'نعمل مع المواقع التي تلبي معايير إمكانية الوصول. كل موقع محدد بميزات إمكانية وصول محددة على خريطتنا التفاعلية، بما في ذلك الوصول للكراسي المتحركة ومراحيض ميسرة ومواقف سيارات.'
        }
      ]
    },
    {
      category: 'رفقاء السفر',
      questions: [
        {
          question: 'ما هو رفيق السفر؟',
          answer: 'رفيق السفر هو متطوع مدرب يرافقك خلال جولاتك لتقديم المساعدة والدعم وضمان حصولك على أفضل تجربة ممكنة. هم على دراية باحتياجات إمكانية الوصول ومعالم الأردن.'
        },
        {
          question: 'كيف يتم اختيار رفقاء السفر؟',
          answer: 'يتم اختيار رفقاء السفر بعناية بناءً على خبرتهم وتدريبهم في دعم إمكانية الوصول وتوافقهم مع احتياجاتك المحددة. يمكنك عرض ملفاتهم الشخصية وتقييماتهم قبل جولتك.'
        },
        {
          question: 'هل يمكنني تقييم رفيق السفر؟',
          answer: 'نعم، بعد كل جولة يمكنك تقييم رفيق السفر وتقديم ملاحظات. هذا يساعدنا في الحفاظ على معايير عالية وتحسين خدماتنا.'
        }
      ]
    },
    {
      category: 'الدعم التقني',
      questions: [
        {
          question: 'كيف أستخدم المساعد الذكي؟',
          answer: 'المساعد الذكي متاح 24/7 للإجابة على الأسئلة حول الجولات وإمكانية الوصول والطقس وتقديم المساعدة في الوقت الفعلي. يمكنك الوصول إليه من خلال التفاعل النصي أو الصوتي.'
        },
        {
          question: 'ماذا لو واجهت مشاكل تقنية؟',
          answer: 'فريق الدعم متاح لمساعدتك في أي مشاكل تقنية. يمكنك التواصل معنا من خلال المساعد الذكي أو دعم البريد الإلكتروني. نوفر أيضاً دعم هاتفي للمسائل العاجلة.'
        },
        {
          question: 'هل معلوماتي الشخصية آمنة؟',
          answer: 'نعم، نأخذ أمان البيانات على محمل الجد. جميع المعلومات الشخصية مشفرة ومخزنة بأمان. نلتزم بمعايير حماية البيانات الدولية ولا نشارك معلوماتك دون موافقة.'
        }
      ]
    }
  ];

  const filteredData = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      
      <main id="main-content" className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            الأسئلة الشائعة
          </h1>
          <p className="text-gray-600">
            ابحث عن إجابات للأسئلة الشائعة حول منصة السياحة الميسرة
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="البحث في الأسئلة الشائعة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* FAQ Content */}
        <div className="space-y-8">
          {filteredData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <QuestionMarkCircleIcon className="h-6 w-6 text-blue-600 mr-2" />
                  {category.category}
                </h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {category.questions.map((item, questionIndex) => {
                  const globalIndex = categoryIndex * 100 + questionIndex;
                  const isOpen = openItems.includes(globalIndex);
                  
                  return (
                    <div key={questionIndex} className="p-6">
                      <button
                        onClick={() => toggleItem(globalIndex)}
                        className="w-full flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md p-2 -m-2"
                        aria-expanded={isOpen}
                      >
                        <h3 className="text-lg font-medium text-gray-900 pr-4">
                          {item.question}
                        </h3>
                        {isOpen ? (
                          <ChevronUpIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDownIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="mt-4 pl-2">
                          <p className="text-gray-700 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            لا تزال لديك أسئلة؟
          </h3>
          <p className="text-blue-700 mb-4">
            فريق الدعم هنا لمساعدتك. تواصل معنا من خلال المساعد الذكي أو دعم البريد الإلكتروني.
          </p>
          <div className="flex space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
              محادثة مع الدعم
            </button>
            <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors duration-200">
              دعم البريد الإلكتروني
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
