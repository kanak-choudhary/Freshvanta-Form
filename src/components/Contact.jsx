import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Check } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [formSent, setFormSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!name || !email || !msg) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setName('');
      setEmail('');
      setSubject('');
      setMsg('');
    }, 3000);
  };

  const contactDetails = [
    {
      icon: <Phone className="w-5 h-5 text-tealAccent" />,
      title: 'Direct Reservation',
      val: '+1 (800) 555-MILK',
      link: 'tel:+18005556455'
    },
    {
      icon: <Mail className="w-5 h-5 text-tealAccent" />,
      title: 'Concierge Desk',
      val: 'pasture@freshvanta.com',
      link: 'mailto:pasture@freshvanta.com'
    },
    {
      icon: <MapPin className="w-5 h-5 text-tealAccent" />,
      title: 'Eco Pastures',
      val: 'Eco-Plains Estate, Suite 700, Meadowlands',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-cream-light relative overflow-hidden">
      {/* Background glowing particles */}
      <div className="absolute right-[-10%] top-1/4 w-[400px] h-[400px] rounded-full bg-mint/10 filter blur-3xl pointer-events-none" />
      <div className="absolute left-[-10%] bottom-0 w-[400px] h-[400px] rounded-full bg-tealAccent/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans text-xs font-bold tracking-widest text-tealAccent uppercase border-b-2 border-mint pb-2">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-navy mt-6">
            Inquire For Direct Delivery
          </h2>
          <p className="font-sans text-sm md:text-base text-navy/60 font-light mt-4 leading-relaxed">
            Connect with our culinary advisors to arrange weekly deliveries or bespoke farm-fresh bulk catering reserves.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left: Contact Info + Premium Map Placeholder */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx}
                  className="flex items-center space-x-4 p-5 rounded-2xl glass-card border border-white/40 shadow-sm"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-mint/20 text-tealAccent">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="font-sans text-[10px] uppercase font-bold tracking-wider text-tealAccent">{detail.title}</p>
                    <a 
                      href={detail.link} 
                      className="font-serif text-base font-bold text-navy hover:text-tealAccent transition-colors duration-300 mt-1 block"
                    >
                      {detail.val}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Premium Custom Map SVG Visual */}
            <div className="relative rounded-3xl overflow-hidden glass-card border border-white/50 p-6 shadow-md aspect-[4/3] flex flex-col justify-between group">
              <div className="absolute inset-0 bg-cover bg-center opacity-10" />
              {/* Custom styled map lines and vector grid */}
              <div className="absolute inset-0 p-4 opacity-75">
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="#3D7C78" strokeWidth="0.3" strokeDasharray="1 1">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="100" y2="20" />
                  <line x1="0" y1="40" x2="100" y2="40" />
                  <line x1="0" y1="60" x2="100" y2="60" />
                  <line x1="0" y1="80" x2="100" y2="80" />
                  <line x1="20" y1="0" x2="20" y2="100" />
                  <line x1="40" y1="0" x2="40" y2="100" />
                  <line x1="60" y1="0" x2="60" y2="100" />
                  <line x1="80" y1="0" x2="80" y2="100" />
                  {/* Rivers / Roads */}
                  <path d="M10 90 C30 80 40 40 90 10" stroke="#A8D5CF" strokeWidth="1.5" strokeDasharray="none" />
                  <path d="M0 30 C30 35 70 70 100 75" stroke="#A8D5CF" strokeWidth="1" strokeDasharray="none" />
                  {/* Pasture shapes */}
                  <rect x="50" y="20" width="20" height="25" rx="5" fill="#A8D5CF" fillOpacity="0.1" stroke="#A8D5CF" strokeWidth="0.5" />
                  <rect x="15" y="55" width="25" height="20" rx="5" fill="#3D7C78" fillOpacity="0.05" stroke="#3D7C78" strokeWidth="0.5" />
                  {/* Coordinates indicator pin */}
                  <g className="animate-float">
                    <circle cx="60" cy="30" r="10" fill="#3D7C78" fillOpacity="0.2" />
                    <circle cx="60" cy="30" r="4" fill="#3D7C78" />
                    <circle cx="60" cy="30" r="1" fill="#A8D5CF" />
                  </g>
                </svg>
              </div>

              <div className="relative z-10 flex flex-col justify-between h-full text-navy">
                <span className="font-sans text-[10px] font-bold tracking-widest uppercase bg-white/60 px-3 py-1.5 rounded-full w-max border border-white">
                  Meadowlands GPS
                </span>
                <div>
                  <h4 className="font-serif text-lg font-bold">FRESHVANTA Pastures</h4>
                  <p className="font-sans text-[11px] text-navy/60 mt-1 font-light">Organic Farming Area Zone 4</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modern Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/50 shadow-lg relative overflow-hidden">
              <AnimatePresence mode="wait">
                {formSent ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-16 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-mint/20 border border-mint flex items-center justify-center text-mint">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-navy">Message Received</h3>
                    <p className="font-sans text-sm text-navy/70 max-w-sm leading-relaxed">
                      We have logged your organic request. Our concierge advisory team will contact you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSend} 
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name field */}
                      <div className="relative">
                        <label className={`absolute left-4 top-3.5 text-xs text-navy/40 font-sans transition-all duration-300 pointer-events-none ${
                          focusedField === 'name' || name ? '-translate-y-2 text-[9px] font-bold text-tealAccent uppercase' : ''
                        }`}>
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          value={name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 pt-6 pb-2 rounded-xl bg-white/40 border border-navy/10 text-navy font-sans text-sm focus:border-mint focus:shadow-mint-glow focus:outline-none transition-all duration-300"
                        />
                      </div>

                      {/* Email field */}
                      <div className="relative">
                        <label className={`absolute left-4 top-3.5 text-xs text-navy/40 font-sans transition-all duration-300 pointer-events-none ${
                          focusedField === 'email' || email ? '-translate-y-2 text-[9px] font-bold text-tealAccent uppercase' : ''
                        }`}>
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 pt-6 pb-2 rounded-xl bg-white/40 border border-navy/10 text-navy font-sans text-sm focus:border-mint focus:shadow-mint-glow focus:outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Subject field */}
                    <div className="relative">
                      <label className={`absolute left-4 top-3.5 text-xs text-navy/40 font-sans transition-all duration-300 pointer-events-none ${
                        focusedField === 'subject' || subject ? '-translate-y-2 text-[9px] font-bold text-tealAccent uppercase' : ''
                      }`}>
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 pt-6 pb-2 rounded-xl bg-white/40 border border-navy/10 text-navy font-sans text-sm focus:border-mint focus:shadow-mint-glow focus:outline-none transition-all duration-300"
                      />
                    </div>

                    {/* Message field */}
                    <div className="relative">
                      <label className={`absolute left-4 top-4 text-xs text-navy/40 font-sans transition-all duration-300 pointer-events-none ${
                        focusedField === 'msg' || msg ? '-translate-y-2.5 text-[9px] font-bold text-tealAccent uppercase' : ''
                      }`}>
                        Your Message
                      </label>
                      <textarea
                        required
                        rows="5"
                        value={msg}
                        onFocus={() => setFocusedField('msg')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setMsg(e.target.value)}
                        className="w-full px-4 pt-6 pb-2 rounded-xl bg-white/40 border border-navy/10 text-navy font-sans text-sm focus:border-mint focus:shadow-mint-glow focus:outline-none transition-all duration-300 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="group relative w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-btn-gradient hover:bg-btn-hover-gradient text-cream text-xs font-bold tracking-widest uppercase shadow-md hover:shadow-teal-glow transition-all duration-300 transform active:translate-y-0"
                    >
                      <span>Send Organic Inquiry</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
