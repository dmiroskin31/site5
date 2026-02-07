import { Phone, Mail, Send, MessageSquare } from 'lucide-react';

export function Contact() {
  const phoneNumber = '+79885743585';
  const phoneDisplay = '+7 988 574 3585';
  const email = 'info@technixa.ru';

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl text-slate-900 mb-6">
          Как с нами связаться
        </h2>
        
        <p className="text-lg text-slate-700 mb-12 max-w-2xl mx-auto">
          Если вам нужна поставка запчастей или подбор аналога — проще всего связаться напрямую. 
          Вы можете позвонить или написать — обсудим позицию и сразу скажем, можем ли помочь.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Телефон */}
          <a 
            href={`tel:${phoneNumber}`}
            className="flex items-center justify-center gap-3 p-6 bg-white hover:bg-slate-900 hover:text-white transition-all group border border-slate-200"
          >
            <Phone className="size-6" />
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-300">Телефон</div>
              <div className="text-lg font-medium">{phoneDisplay}</div>
            </div>
          </a>

          {/* Email */}
          <a 
            href={`mailto:${email}`}
            className="flex items-center justify-center gap-3 p-6 bg-white hover:bg-slate-900 hover:text-white transition-all group border border-slate-200"
          >
            <Mail className="size-6" />
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-300">Email</div>
              <div className="text-lg font-medium">{email}</div>
            </div>
          </a>

          {/* Telegram */}
          <a 
            href={`https://t.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-6 bg-white hover:bg-slate-900 hover:text-white transition-all group border border-slate-200"
          >
            <Send className="size-6" />
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-300">Telegram</div>
              <div className="text-lg font-medium">Написать</div>
            </div>
          </a>

          {/* Max Messenger */}
          <a 
            href="https://max.ru/u/f9LHodD0cOIcV6ZS-JMTrmc61oVVfV2MJgXzWNtYlcx14Dp7s7VNJG1OzSo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-6 bg-white hover:bg-slate-900 hover:text-white transition-all group border border-slate-200"
          >
            <MessageSquare className="size-6" />
            <div className="text-left">
              <div className="text-sm text-slate-600 group-hover:text-slate-300">Max Messenger</div>
              <div className="text-lg font-medium">Написать</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
