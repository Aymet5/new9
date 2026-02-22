import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Calendar, Clock, User, Phone, CheckCircle, ChevronRight, Star, MapPin, Sparkles } from 'lucide-react';

const MASTERS = [
  { id: 'aydys', name: 'Айдыс', types: ['men', 'women', 'color'], desc: 'Мастер мужских и женских стрижек', exp: 'Топ-мастер' },
  { id: 'kezhik', name: 'Кежик', types: ['men'], desc: 'Мастер мужских стрижек', exp: 'Барбер' },
  { id: 'aydemir', name: 'Айдемир', types: ['men'], desc: 'Мастер мужских стрижек', exp: 'Барбер' },
  { id: 'mengi', name: 'Менги', types: ['men'], desc: 'Мастер мужских стрижек', exp: 'Барбер' },
  { id: 'sulde', name: 'Сулде', types: ['men'], desc: 'Мастер мужских стрижек', exp: 'Барбер' },
];

const SERVICES = {
  women: [
    { id: 'w1', name: 'Модельная', price: '700 р' },
    { id: 'w2', name: 'Каре', price: '1000 р' },
    { id: 'w3', name: 'Каскад', price: '1500 р' },
    { id: 'w4', name: 'Подравнивание', price: '500 р' },
    { id: 'w5', name: 'Лесенка', price: '1500 р' },
    { id: 'w6', name: 'Челка', price: 'от 200 р' },
  ],
  color: [
    { id: 'c1', name: 'Тонирование', price: 'от 2000 р' },
    { id: 'c2', name: 'Мелирование', price: 'от 4000 р' },
    { id: 'c3', name: 'С техникой', price: 'от 5000 р' },
    { id: 'c4', name: 'Блондирование', price: 'от 4000 р' },
    { id: 'c5', name: 'Покраска с вашей краской', price: 'от 1500 р' },
  ],
  men: [
    { id: 'm1', name: 'Модельная стрижка', price: '600 р' },
    { id: 'm2', name: 'Спортивная стрижка (под насадку)', price: '400 р' },
    { id: 'm3', name: 'Фейд (Fade)', price: '800 р' },
    { id: 'm4', name: 'Кроп (Crop)', price: '800 р' },
    { id: 'm5', name: 'Оформление бороды', price: '400 р' },
    { id: 'm6', name: 'Камуфляж седины', price: '600 р' },
    { id: 'm7', name: 'Детская стрижка (до 12 лет)', price: '500 р' },
  ]
};

const TELEGRAM_BOT_TOKEN = '8554220314:AAF8_c4YHusge0qbTBABjL8wFHXjvq47nPQ';
const CHAT_IDS = ['5446101221', '-1003875610354'];

export default function App() {
  const [activeTab, setActiveTab] = useState<'men' | 'women' | 'color'>('men');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    category: 'men',
    service: '',
    master: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });

  const handleCategoryChange = (cat: string) => {
    setFormData({ ...formData, category: cat, service: '', master: '' });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.startsWith('7') || val.startsWith('8')) {
      val = val.substring(1);
    }
    let formatted = '+7';
    if (val.length > 0) formatted += ' (' + val.substring(0, 3);
    if (val.length >= 4) formatted += ') ' + val.substring(3, 6);
    if (val.length >= 7) formatted += '-' + val.substring(6, 8);
    if (val.length >= 9) formatted += '-' + val.substring(8, 10);
    if (val.length === 0) formatted = '';
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceName = SERVICES[formData.category as keyof typeof SERVICES].find(s => s.id === formData.service)?.name || 'Не выбрано';
    const masterName = MASTERS.find(m => m.id === formData.master)?.name || 'Любой';

    const text = `
🔥 <b>Новая запись! (ВАЙБ)</b>

👤 <b>Имя:</b> ${formData.name}
📞 <b>Телефон:</b> ${formData.phone}

✂️ <b>Услуга:</b> ${serviceName}
👨‍🎨 <b>Мастер:</b> ${masterName}
📅 <b>Дата:</b> ${formData.date}
⏰ <b>Время:</b> ${formData.time}
    `;

    try {
      for (const chatId of CHAT_IDS) {
        await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: 'HTML'
          })
        });
      }
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          category: 'men',
          service: '',
          master: '',
          date: '',
          time: '',
          name: '',
          phone: ''
        });
      }, 5000);
    } catch (error) {
      console.error("Error sending to TG", error);
      alert("Ошибка при отправке. Пожалуйста, проверьте подключение к интернету.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableMasters = MASTERS.filter(m => m.types.includes(formData.category));

  return (
    <div className="min-h-screen dot-bg font-sans selection:bg-orange-500/30 flex flex-col">
      <div className="flex-grow pb-20">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-card border-b-0 border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-orange-500">ВАЙБ.</div>
          <a href="#booking" className="px-5 py-2.5 bg-orange-500 text-black font-bold rounded-full text-sm hover:bg-orange-400 transition-colors">
            Записаться
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-20 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-medium mb-8 text-orange-400 border border-orange-500/20">
              <Sparkles className="w-4 h-4" />
              <span>Твой идеальный стиль начинается здесь</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight">
              СОЗДАЕМ <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">ВАЙБ</span><br />
              В КАЖДОЙ СТРИЖКЕ
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto px-4">
              Профессиональные мастера, современный подход и атмосфера, в которую хочется возвращаться.
            </p>
            <a href="#booking" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 text-black font-bold rounded-full text-lg hover:bg-orange-400 hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)]">
              Записаться онлайн <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Masters */}
      <section className="py-20 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Наши Мастера</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {MASTERS.map((master, idx) => (
              <motion.div
                key={master.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 rounded-3xl flex flex-col items-center text-center hover:border-orange-500/30 transition-colors group"
              >
                <div className="w-24 h-24 rounded-full bg-zinc-900 mb-4 flex items-center justify-center border-2 border-white/10 group-hover:border-orange-500/50 transition-colors shadow-lg">
                  <User className="w-10 h-10 text-gray-500 group-hover:text-orange-500 transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-1">{master.name}</h3>
                <div className="text-xs font-medium text-orange-400 mb-3 uppercase tracking-wider">{master.exp}</div>
                <p className="text-sm text-gray-500">{master.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Prices */}
      <section className="py-20 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Услуги и Цены</h2>
          
          <div className="flex justify-start md:justify-center gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
            {[
              { id: 'men', label: 'Мужские' },
              { id: 'women', label: 'Женские' },
              { id: 'color', label: 'Окрашивание' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-orange-500 text-black shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                    : 'glass-card text-gray-400 hover:text-white hover:border-orange-500/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass-card rounded-3xl p-2 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="divide-y divide-white/5"
              >
                {SERVICES[activeTab].map(service => (
                  <div key={service.id} className="flex justify-between items-center p-4 hover:bg-white/5 rounded-2xl transition-colors">
                    <span className="font-medium text-base md:text-lg">{service.name}</span>
                    <span className="font-bold text-orange-400">{service.price}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-20 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card p-6 md:p-10 rounded-[2.5rem] relative overflow-hidden">
            {/* Decorative blur */}
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Оформить запись</h2>
            
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 bg-orange-500/20 text-orange-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Вы успешно записаны!</h3>
                <p className="text-gray-400">Мы ждем вас в назначенное время.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Категория</label>
                    <div className="relative">
                      <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <select 
                        required
                        value={formData.category}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl appearance-none focus:border-orange-500/50"
                      >
                        <option value="men">Мужские стрижки</option>
                        <option value="women">Женские стрижки</option>
                        <option value="color">Окрашивание</option>
                      </select>
                    </div>
                  </div>

                  {/* Service */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Услуга</label>
                    <div className="relative">
                      <Star className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <select 
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl appearance-none focus:border-orange-500/50"
                      >
                        <option value="" disabled>Выберите услугу</option>
                        {SERVICES[formData.category as keyof typeof SERVICES].map(s => (
                          <option key={s.id} value={s.id}>{s.name} ({s.price})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Master */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-1">Мастер</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                    <select 
                      required
                      value={formData.master}
                      onChange={(e) => setFormData({...formData, master: e.target.value})}
                      className="w-full pl-12 pr-4 py-4 rounded-2xl appearance-none focus:border-orange-500/50"
                    >
                      <option value="" disabled>Выберите мастера</option>
                      {availableMasters.map(m => (
                        <option key={m.id} value={m.id}>{m.name} ({m.desc})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Дата</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <input 
                        type="date" 
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl [color-scheme:dark] focus:border-orange-500/50"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Время</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <input 
                        type="time" 
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl [color-scheme:dark] focus:border-orange-500/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Ваше имя</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <input 
                        type="text" 
                        required
                        placeholder="Иван Иванов"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl focus:border-orange-500/50"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Телефон</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500/70" />
                      <input 
                        type="tel" 
                        required
                        maxLength={18}
                        placeholder="+7 (999) 000-00-00"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl focus:border-orange-500/50"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-orange-500 text-black font-bold rounded-2xl text-lg hover:bg-orange-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                >
                  {isSubmitting ? 'Отправка...' : 'Подтвердить запись'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#050505] py-12 px-6 border-t border-white/5 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-black tracking-tighter text-orange-500 mb-4">ВАЙБ.</div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Мы верим, что хорошая прическа — это не просто стрижка, а способ самовыражения. Ждем вас в нашем уютном пространстве.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Адрес</h4>
            <p className="text-gray-400 text-sm flex items-start gap-2">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              ТД '5 Звёзд' 1 этаж,<br/>г. Кызыл
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">График работы</h4>
            <p className="text-gray-400 text-sm flex items-start gap-2">
              <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              Ежедневно<br/>09:00 — 19:00
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
