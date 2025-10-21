'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import { 
  PaperAirplaneIcon,
  MicrophoneIcon,
  SpeakerWaveIcon,
  XMarkIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isVoice?: boolean;
}

export default function ChatPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [context, setContext] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userData = getUser();
    setUser(userData);
    setIsLoading(false);

    // Add welcome message
    setMessages([{
      id: '1',
      text: `مرحباً ${userData?.name || 'مسافر'}! أنا مساعدك الذكي للسفر. كيف يمكنني مساعدتك في تخطيط رحلتك الميسرة عبر الأردن اليوم؟`,
      sender: 'bot',
      timestamp: new Date()
    }]);

    // Set user context for personalized responses
    setContext({
      name: userData?.name,
      disabilityType: userData?.disabilityType,
      location: 'الأردن',
      preferences: ['إمكانية الوصول', 'الطقس', 'النقل']
    });

    // Generate contextual suggestions
    generateSuggestions(userData);
  }, [router]);

  const handleLogout = () => {
    logout();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateSuggestions = (userData: any) => {
    const suggestions = [
      "أخبرني عن أفضل الأماكن الميسرة في عمان",
      "ما هو الطقس المتوقع اليوم؟",
      "ساعدني في العثور على مطعم ميسر قريب",
      "كيف يمكنني الوصول إلى البتراء بالكرسي المتحرك؟",
      "ما هي أفضل أوقات زيارة البحر الميت؟"
    ];
    setSuggestions(suggestions);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Context-aware responses
    const disabilityContext = context?.disabilityType;
    const userName = context?.name;
    
    if (input.includes('petra') || input.includes('rose city') || input.includes('البتراء')) {
      const accessibilityInfo = disabilityContext === 'wheelchair' 
        ? "البتراء لديها مسارات مخصصة للكراسي المتحركة مع منحدرات ميسرة ومناطق استراحة متعددة."
        : disabilityContext === 'visual'
        ? "البتراء توفر أدلة صوتية مفصلة وخرائط لمسية ومرشدين مدربين على دعم ضعاف البصر."
        : "البتراء توفر جميع أنواع الدعم لإمكانية الوصول.";
      
      return `البتراء خيار رائع${userName ? ` ${userName}` : ''}! إنها موقع تراث عالمي لليونسكو. ${accessibilityInfo} أنصح بمنطقة منظر الخزانة التي بها أفضل إمكانية وصول. هل تريد مني مساعدتك في حجز جولة مخصصة؟`;
    }
    
    if (input.includes('dead sea') || input.includes('البحر الميت')) {
      const safetyInfo = disabilityContext === 'wheelchair'
        ? "البحر الميت لديه شواطئ ميسرة مع كراسي متحركة خاصة للماء ومساعدين مدربين."
        : "البحر الميت آمن وميسر لجميع أنواع الإعاقات مع مرافق متخصصة.";
      
      return `البحر الميت مثالي للاسترخاء${userName ? ` ${userName}` : ''}! ${safetyInfo} الطين الغني بالمعادن علاجي وتجربة الطفو فريدة. يمكنني مساعدتك في العثور على منتجعات ميسرة وخيارات النقل المناسبة.`;
    }
    
    if (input.includes('accessibility') || input.includes('wheelchair') || input.includes('إمكانية الوصول')) {
      return `الأردن يحقق تقدماً كبيراً في إمكانية الوصول${userName ? ` ${userName}` : ''}! بناءً على احتياجاتك المحددة، يمكنني تقديم معلومات دقيقة عن إمكانية الوصول في أي موقع. ما نوع المساعدة التي تحتاجها تحديداً؟`;
    }
    
    if (input.includes('weather') || input.includes('temperature') || input.includes('الطقس')) {
      return `الطقس في الأردن مثالي للجولات الخارجية${userName ? ` ${userName}` : ''}! حالياً مشمس ودرجة الحرارة مريحة. أنصح بحماية من الشمس والبقاء رطباً. هل تريد تحديثات الطقس لتواريخ سفرك المحددة؟`;
    }
    
    if (input.includes('food') || input.includes('restaurant') || input.includes('طعام') || input.includes('مطعم')) {
      return `المطبخ الأردني لذيذ وميسر${userName ? ` ${userName}` : ''}! يمكنني التوصية بمطاعم مخصصة لاحتياجاتك مع قوائم طعام بلغات متعددة وموظفين مدربين. ما نوع الطعام الذي تفضله؟`;
    }
    
    if (input.includes('transport') || input.includes('getting around') || input.includes('نقل')) {
      return `الأردن لديه خيارات نقل ميسرة متنوعة${userName ? ` ${userName}` : ''}! يمكنني ترتيب النقل الذي يلبي احتياجاتك المحددة. إلى أين تخطط للسفر؟ سأجد لك أفضل خيارات النقل الميسرة.`;
    }
    
    if (input.includes('help') || input.includes('مساعدة') || input.includes('ساعدني')) {
      return `أنا هنا لمساعدتك${userName ? ` ${userName}` : ''}! يمكنني المساعدة في:
      • التوصيات الشخصية للجولات
      • معلومات إمكانية الوصول المحددة
      • تحديثات الطقس والتنبيهات
      • ترتيب النقل الميسر
      • العثور على المطاعم والخدمات المناسبة
      ماذا تحتاج تحديداً؟`;
    }
    
    return `أنا هنا لمساعدتك${userName ? ` ${userName}` : ''} في جعل تجربتك في الأردن مذهلة! بناءً على تفضيلاتك، يمكنني تقديم توصيات شخصية ومعلومات دقيقة. ماذا تريد أن تعرف عن رحلتك؟`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser. Please use a modern browser like Chrome or Edge.');
      return;
    }

    setIsListening(true);
    // In a real implementation, you would integrate with Web Speech API
    setTimeout(() => {
      setIsListening(false);
      setInputText('Voice input would be processed here');
    }, 2000);
  };

  const handleVoiceOutput = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      
      <main id="main-content" className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            المساعد الذكي للسفر
          </h1>
          <p className="text-gray-600">
            احصل على دعم فوري وتوصيات شخصية لمغامرتك في الأردن
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 bg-blue-50 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <ChatBubbleLeftRightIcon className="h-6 w-6 text-white" />
              </div>
            <div>
              <h3 className="font-semibold text-gray-900">المساعد الذكي</h3>
              <p className="text-sm text-gray-600">دائماً هنا للمساعدة</p>
            </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                placeholder="اكتب رسالتك..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={isListening}
                />
              </div>
              
              <button
                onClick={handleVoiceInput}
                disabled={isListening}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  isListening
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                aria-label="إدخال صوتي"
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => handleVoiceOutput(messages[messages.length - 1]?.text || '')}
                disabled={isSpeaking || messages.length === 0}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  isSpeaking
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                aria-label="إخراج صوتي"
              >
                <SpeakerWaveIcon className="h-5 w-5" />
              </button>
              
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isListening}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                aria-label="إرسال رسالة"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Smart Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">اقتراحات ذكية:</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(suggestion)}
                  className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => setInputText('أخبرني عن المعالم الميسرة في الأردن')}
            className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm"
          >
            المعالم الميسرة
          </button>
          <button 
            onClick={() => setInputText('ما هو الطقس في الأردن؟')}
            className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm"
          >
            معلومات الطقس
          </button>
          <button 
            onClick={() => setInputText('ساعدني في العثور على مطاعم ميسرة')}
            className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm"
          >
            المطاعم
          </button>
          <button 
            onClick={() => setInputText('أحتاج مساعدة في النقل')}
            className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm"
          >
            النقل
          </button>
        </div>
      </main>
    </div>
  );
}
