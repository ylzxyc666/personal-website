import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { t } from '@/i18n/translations';
import { AVATAR_SYSTEM_PROMPT } from '@/data/avatarPrompt';
import { PUBLIC_CHAT_API_URL, PUBLIC_SUPABASE_ANON_KEY } from '@/config/public';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AvatarPage() {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: language === 'zh'
        ? '你好！我是陈一诺的数字分身，有什么想了解我的吗？随便问～'
        : "Hi! I'm Noah's digital avatar. Feel free to ask me anything!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    // 聊天后端地址与 anon key（公开配置，见 src/config/public.ts）
    const chatApiUrl = PUBLIC_CHAT_API_URL;
    const anonKey = PUBLIC_SUPABASE_ANON_KEY;

    try {
      const response = await fetch(chatApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: AVATAR_SYSTEM_PROMPT },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMsg },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || '抱歉，我暂时无法回答这个问题。';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: language === 'zh'
            ? '抱歉，网络出了点问题，稍后再试试吧～'
            : 'Sorry, something went wrong. Please try again later.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="w-full py-16 md:py-20 pt-24 md:pt-28">
      <div className="max-w-2xl mx-auto px-4 md:px-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">{t('avatar.title', language)}</h2>
        <p className="text-sm text-muted-foreground mb-6">{t('avatar.subtitle', language)}</p>

        {/* 聊天窗口 */}
        <div className="bg-white rounded-xl shadow-md flex flex-col" style={{ height: '60vh', minHeight: '400px' }}>
          {/* 消息列表 */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#0045AD] text-white rounded-br-md'
                      : 'bg-gray-100 text-foreground rounded-bl-md'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-2.5 rounded-2xl rounded-bl-md text-sm text-muted-foreground">
                  <span className="inline-flex gap-1">
                    <span className="animate-bounce">·</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>·</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>·</span>
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* 输入区 */}
          <div className="border-t border-gray-100 p-3">
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('avatar.placeholder', language)}
                className="flex-1 resize-none border border-gray-200 rounded-lg px-3 py-2 text-sm
                  focus:outline-none focus:ring-2 focus:ring-[#0045AD]/30 focus:border-[#0045AD]
                  max-h-24"
                rows={1}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${input.trim() && !loading
                    ? 'bg-[#0045AD] text-white hover:bg-[#003a8c] cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
              >
                {t('avatar.send', language)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
