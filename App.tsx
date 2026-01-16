
import React, { useEffect, useState } from 'react';
import { 
  Bell, 
  Zap, 
  Smartphone, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MousePointer2,
  Lock,
  TriangleAlert
} from 'lucide-react';

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(475); // ~8 minutes
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Novo PIX: R$ 19,90", visible: true },
    { id: 2, text: "App Instalado por João M.", visible: false },
    { id: 3, text: "Venda Aprovada! R$ 497,00", visible: false },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    const notifTimer = setInterval(() => {
      setNotifications(prev => {
        const next = [...prev];
        const visibleIdx = next.findIndex(n => n.visible);
        next[visibleIdx].visible = false;
        const nextIdx = (visibleIdx + 1) % next.length;
        next[nextIdx].visible = true;
        return next;
      });
    }, 4000);
    return () => { clearInterval(timer); clearInterval(notifTimer); };
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const perfectPayLink = "https://go.perfectpay.com.br/PPU38CQ6622/?upsell=true";
  const declineLink = "https://nilsonrodrigues.shop/pacote-sistemas/?utm_source=upsellnexfy";

  return (
    <div className="relative min-h-screen selection:bg-blue-500 selection:text-white pb-20">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px] glow-effect"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/10 blur-[120px] glow-effect"></div>
      </div>

      {/* Progress Header - Exact Match to Reference Image with 90% */}
      <div className="w-full flex justify-center pt-8 px-4">
        <div className="max-w-2xl w-full bg-[#0a0205] border border-red-900/40 rounded-3xl p-6 md:p-8 shadow-[0_0_30px_rgba(220,38,38,0.15)] flex flex-col items-center">
          <div className="flex items-center gap-3 mb-5">
            <TriangleAlert className="text-yellow-500 fill-yellow-500/20" size={24} />
            <h2 className="text-red-500/90 text-sm md:text-base font-bold text-center leading-tight tracking-wide">
              ESPERA! NÃO FECHE ESTA PÁGINA. SUA COMPRA ESTÁ SENDO PROCESSADA...
            </h2>
          </div>
          
          <div className="w-full h-2.5 bg-slate-900/80 rounded-full overflow-hidden mb-3">
            <div className="h-full bg-red-500/80 w-[90%] shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all duration-1000"></div>
          </div>
          
          <div className="w-full flex justify-between items-center text-[10px] md:text-xs font-bold tracking-widest text-blue-400/70">
            <span>CONFIGURANDO ACESSO</span>
            <span className="text-red-500/80 uppercase">90% CONCLUÍDO</span>
          </div>
        </div>
      </div>

      <section className="container mx-auto px-4 pt-12 pb-16 min-h-[70vh] flex flex-col items-center justify-center">
        
        {/* Hero Title */}
        <div className="text-center max-w-4xl mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Dê o <span className="text-gradient">Próximo Passo</span> e Tenha Seu Próprio App Nativo
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Sua plataforma NexFy agora no bolso dos seus clientes. Aumente sua taxa de conversão em até 40% com notificações push ilimitadas.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-6xl items-center">
          
          {/* Left Column: The Device */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-[280px] md:w-[320px] animate-float">
              {/* iPhone Frame */}
              <div className="relative z-20 rounded-[3rem] border-[12px] border-slate-900 shadow-[0_0_60px_-15px_rgba(59,130,246,0.5)] bg-slate-950 overflow-hidden aspect-[9/19]">
                {/* Screen Content Simulation */}
                <div className="w-full h-full bg-slate-900/50 flex flex-col p-6">
                  <div className="w-full h-6 flex justify-between items-center mb-8 px-2">
                    <span className="text-[10px] font-bold">9:41</span>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-10 w-32 bg-blue-500/20 rounded-lg border border-blue-500/30"></div>
                    <div className="h-32 w-full bg-slate-800/50 rounded-2xl border border-white/5"></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 bg-slate-800/50 rounded-xl border border-white/5"></div>
                      <div className="h-20 bg-slate-800/50 rounded-xl border border-white/5"></div>
                    </div>
                  </div>

                  <div className="mt-auto mb-4 w-full h-12 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-600/20">
                    Sua Plataforma
                  </div>
                </div>

                {/* Floating Notification Logic */}
                <div className="absolute inset-0 z-30 flex flex-col items-center pt-24 pointer-events-none px-4">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`w-full p-4 glass rounded-2xl shadow-2xl transition-all duration-700 transform ${notif.visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-8 scale-95 absolute'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                          <Bell className="text-blue-400" size={18} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Notificação Push</p>
                          <p className="text-sm font-bold text-white">{notif.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative elements behind phone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>
            </div>
          </div>

          {/* Right Column: Copy & Pricing */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="glass p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden group">
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                  <Sparkles size={24} />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Por que ter o Aplicativo da sua própria plataforma?</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <CheckCircle2 size={18} className="text-blue-400" />
                    Autoridade Máxima
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Sua marca na tela inicial do cliente passa 10x mais confiança que um site comum.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Zap size={18} className="text-blue-400" />
                    Push Notifications
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Dispare avisos de vendas, lembretes e ofertas sem gastar 1 centavo com SMS ou Email.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <MousePointer2 size={18} className="text-blue-400" />
                    Fidelização Viral
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Clientes que usam o app tendem a comprar novamente 3x mais rápido.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Lock size={18} className="text-blue-400" />
                    Acesso Vitalício
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Pague uma única vez e tenha a tecnologia para sempre em sua plataforma.
                  </p>
                </div>
              </div>

              {/* Pricing Box */}
              <div className="bg-slate-950/80 rounded-3xl p-8 border border-white/5 shadow-inner">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Investimento Único</span>
                    <div className="flex items-end gap-2">
                      <span className="text-slate-500 line-through text-lg mb-1">R$ 197,00</span>
                      <span className="text-4xl md:text-5xl font-black text-white">R$ 19,90</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 max-w-xs">
                    <div className="flex justify-between items-center text-[10px] font-bold text-red-500 mb-1.5 px-1 uppercase tracking-wider">
                      <span>Oferta Expira em:</span>
                      <span className="font-mono">{formatTime(timeLeft)}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-red-500 transition-all duration-1000 rounded-full"
                        style={{ width: `${(timeLeft / 475) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <a 
                  href={perfectPayLink}
                  className="mt-8 relative w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black text-xl rounded-2xl shadow-[0_15px_30px_-5px_rgba(37,99,235,0.4)] transition-all duration-300 hover:scale-[1.02] hover:brightness-110 active:scale-95 group overflow-hidden"
                >
                  <div className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  <span className="relative z-10 flex items-center gap-3">
                    SIM! QUERO TER MEU APP
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </a>

                <div className="mt-6 flex flex-wrap justify-center gap-6 opacity-60">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <ShieldCheck size={14} className="text-green-500" />
                    PAGAMENTO SEGURO
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <CheckCircle2 size={14} className="text-green-500" />
                    LIBERAÇÃO IMEDIATA
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <Smartphone size={14} className="text-green-500" />
                    COMPATÍVEL COM iOS & ANDROID
                  </div>
                </div>
              </div>
            </div>

            {/* Substantial Decline Link - Updated with new requested URL */}
            <div className="text-center mt-6">
              <a 
                href={declineLink}
                className="text-slate-500 hover:text-white text-sm md:text-base font-bold transition-all duration-300 hover:underline underline-offset-4 opacity-70 hover:opacity-100 px-4 py-2"
              >
                Não, quero ficar sem o App
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* Footer minimal info */}
      <footer className="py-12 border-t border-white/5 bg-slate-950/40">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 text-[10px] font-medium tracking-widest uppercase">
            © 2026 NexFy • Tecnologia de Alta Performance para Infoprodutores
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
