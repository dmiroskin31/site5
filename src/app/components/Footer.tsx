import { Phone, Send, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '+79885743585'; // Номер для ссылок (без пробелов и скобок)
  const phoneDisplay = '+7 988 574 3585'; // Номер для отображения

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-xl text-white mb-3">TECHNIXA</div>
            <p className="text-sm">
              Поставка запчастей для промышленного оборудования
            </p>
          </div>

          <div>
            <h4 className="text-white mb-3 text-sm">Контакты</h4>
            <p className="text-sm mb-2">info@technixa.ru</p>
            <div className="flex items-center gap-3">
              <a 
                href={`tel:${phoneNumber}`}
                className="text-sm hover:text-white transition-colors flex items-center gap-1"
              >
                <Phone className="size-4" />
                {phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <a 
                href={`https://t.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="Telegram"
              >
                <Send className="size-5" />
              </a>
              <a 
                href="https://max.ru/u/f9LHodD0cOIcV6ZS-JMTrmc61oVVfV2MJgXzWNtYlcx14Dp7s7VNJG1OzSo"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="Max Messenger"
              >
                <MessageSquare className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-3 text-sm">Режим работы</h4>
            <p className="text-sm mb-2">Пн - Пт: 9:00 - 18:00</p>
            <p className="text-sm text-slate-500">Обработка запросов 24 ч</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-sm text-center">
          <p>&copy; {currentYear} TECHNIXA. Все права защищены.</p>
          <p className="mt-2 text-slate-500">
            <Link 
              to="/privacy-policy" 
              className="hover:text-slate-300 transition-colors"
            >
              Политика конфиденциальности
            </Link>
            {' • '}
            <Link 
              to="/personal-data-processing" 
              className="hover:text-slate-300 transition-colors"
            >
              Обработка персональных данных
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}