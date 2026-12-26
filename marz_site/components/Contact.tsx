import React, { useState } from 'react';
import BrandIcon from './BrandIcon';

const Contact: React.FC = () => {
  const email = 'poddapsychotherapy@gmail.com';
  const subject = 'Appointment request';
  const [formData, setFormData] = useState({
    name: '',
    appointment: 'Free 15-minute introductory call',
    format: 'Online',
    availability: 'Flexible'
  });
  const [feedback, setFeedback] = useState('');
  const [showCopy, setShowCopy] = useState(false);
  const cleanName = formData.name.trim().replace(/[\r\n\t]+/g, ' ');
  const requestText = [
    'Hello Marzia,',
    '',
    'I would like to arrange: ' + formData.appointment + '.',
    'Preferred format: ' + formData.format,
    'Availability (UK time): ' + formData.availability,
    ...(cleanName ? ['', 'My name is ' + cleanName + '.'] : []),
    '',
    'Please let me know which times are available. Thank you.'
  ].join('\r\n');

  const openEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const draft = document.createElement('a');
    draft.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(requestText)}`;
    document.body.appendChild(draft);
    draft.click();
    draft.remove();
    setFeedback('If your email draft opened, press Send. If nothing opened, copy the request below and send it from your own email account.');
    setShowCopy(true);
  };

  const copyRequest = async () => {
    setShowCopy(true);
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(requestText);
      setFeedback('Request copied. Paste it into an email to ' + email + ' and press Send.');
    } catch {
      setFeedback('Select and copy the request text below, then send it from your email account.');
    }
  };

  return (
    <section className="marz-contact py-24" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="marz-space-divider" aria-hidden="true">
          <BrandIcon className="marz-space-divider-icon" />
          <p>Make space for more of yourself.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-xs uppercase tracking-[0.4em] text-brand-teal font-bold mb-4">Arrange a free 15-minute introductory call</h2>
            <BrandIcon kind="lotus" className="marz-area-icon" />
            <p className="text-brand-text/70 leading-relaxed mb-12 text-lg">
              Choose a free introductory call or an assessment session below, or email me directly. I will reply to arrange a suitable time. All enquiries are treated with discretion and confidentiality.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-brand-soft flex items-center justify-center text-brand-teal flex-shrink-0 group-hover:bg-brand-mist transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-teal font-bold mb-1">Email Enquiry</p>
                  <a href="mailto:poddapsychotherapy@gmail.com" className="break-all text-brand-text font-serif text-xl hover:text-brand-teal transition-colors">poddapsychotherapy@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-brand-soft flex items-center justify-center text-brand-teal flex-shrink-0 group-hover:bg-brand-mist transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-teal font-bold mb-1">Clinic Locations</p>
                  <p className="text-brand-text font-serif text-xl">London N19 & Online Worldwide</p>
                </div>
              </div>
            </div>

            <div className="mt-14 grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-2xl border border-brand-mist/50 shadow-sm hover:border-brand-teal transition-colors">
                <p className="text-[10px] uppercase tracking-widest text-brand-teal font-bold mb-2">Session Length</p>
                <p className="text-brand-text text-sm italic">Typically 50 minutes.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-brand-mist/50 shadow-sm hover:border-brand-teal transition-colors">
                <p className="text-[10px] uppercase tracking-widest text-brand-teal font-bold mb-2">Fees</p>
                <p className="text-brand-text text-sm italic">Fees and arrangements are discussed and agreed in advance.</p>
              </div>
            </div>

            <div className="mt-20 p-8 bg-stone-50 border border-brand-mist/30 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                 <svg className="w-20 h-20 text-brand-teal" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              </div>
              <p className="text-[10px] font-bold text-brand-teal uppercase tracking-[0.2em] mb-3">Crisis Support & Emergencies</p>
              <p className="text-sm text-brand-text/70 leading-relaxed mb-6">
                If you are experiencing a mental health emergency or are at risk of harm, please contact the emergency services or a crisis line immediately:
              </p>
              <div className="flex flex-col sm:flex-row gap-8">
                <div>
                  <p className="text-xs font-bold text-brand-text uppercase mb-1">UK Emergency</p>
                  <p className="text-lg font-serif text-brand-teal">999</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-text uppercase mb-1">The Samaritans</p>
                  <p className="text-lg font-serif text-brand-teal">116 123</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-soft p-6 sm:p-10 md:p-14 min-w-0 rounded-[3.5rem] border border-brand-mist/50 shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-teal/5 rounded-full blur-3xl -z-10" />

            <form id="enquiry-form" onSubmit={openEmail}>
              <h3 className="text-3xl font-serif text-brand-text mb-2">Request a session</h3>
              <p className="text-sm leading-relaxed text-brand-text/80 mb-8">
                Choose what you would like to arrange. Marzia will respond by email to confirm a suitable time.
              </p>
              <fieldset className="space-y-6 min-w-0">
                <div>
                  <label htmlFor="appointment" className="block text-sm font-bold text-brand-teal mb-2">I'd like to arrange</label>
                  <select id="appointment" name="appointment" value={formData.appointment}
                    onChange={(e) => setFormData({...formData, appointment: e.target.value})}
                    className="w-full px-4 py-4 rounded-2xl border border-brand-mist bg-white text-sm focus:outline-none focus:ring-4 focus:ring-brand-teal/10">
                    <option>Free 15-minute introductory call</option>
                    <option>Assessment session</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="format" className="block text-sm font-bold text-brand-teal mb-2">Preferred format</label>
                  <select id="format" name="format" value={formData.format}
                    onChange={(e) => setFormData({...formData, format: e.target.value})}
                    className="w-full px-4 py-4 rounded-2xl border border-brand-mist bg-white text-sm focus:outline-none focus:ring-4 focus:ring-brand-teal/10">
                    <option>Online</option>
                    <option>In person (London N19)</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="availability" className="block text-sm font-bold text-brand-teal mb-2">Preferred time (UK time)</label>
                  <select id="availability" name="availability" value={formData.availability}
                    onChange={(e) => setFormData({...formData, availability: e.target.value})}
                    className="w-full px-4 py-4 rounded-2xl border border-brand-mist bg-white text-sm focus:outline-none focus:ring-4 focus:ring-brand-teal/10">
                    <option>Flexible</option>
                    <option>Weekday mornings</option>
                    <option>Weekday afternoons</option>
                    <option>Weekday evenings</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-brand-teal mb-2">Your preferred name <span className="font-normal">(optional)</span></label>
                  <input type="text" id="name" name="name" autoComplete="given-name" maxLength={80}
                    className="w-full px-4 py-4 rounded-2xl border border-brand-mist bg-white text-sm focus:outline-none focus:ring-4 focus:ring-brand-teal/10"
                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <p className="text-sm text-brand-text/80 leading-relaxed">Please do not include sensitive clinical or personal health information in your initial email.</p>
                <button type="submit" className="w-full min-h-12 px-6 py-4 rounded-2xl bg-brand-teal text-white font-bold text-base hover:bg-brand-petrol focus:outline-none focus:ring-4 focus:ring-brand-teal/20 transition-colors">
                  Open email app
                </button>
                <div className="text-sm text-brand-text/80 leading-relaxed">
                  <p>Your email app opens with the request prepared. Press <strong>Send</strong> in your email app to complete it. A session is not booked until Marzia confirms it.</p>
                  <div className="mt-4 p-4 rounded-2xl border border-brand-mist bg-white">
                    <p className="font-bold text-brand-text mb-2">Email app not opening?</p>
                    <p className="mb-3">Copy your request, then paste it into a new email addressed to <a className="underline font-bold break-all" href={`mailto:${email}`}>{email}</a>.</p>
                    <button type="button" onClick={copyRequest} className="w-full min-h-12 rounded-xl border-2 border-brand-teal font-bold text-brand-teal px-4 py-3 hover:bg-brand-mist">Copy my request</button>
                    <div className="flex flex-wrap gap-4 mt-4">
                      <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-bold text-brand-teal">Open Gmail</a>
                      <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}&subject=${encodeURIComponent(subject)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-bold text-brand-teal">Open Outlook</a>
                    </div>
                    {showCopy && <div className="mt-4"><label htmlFor="request-copy" className="block text-sm font-bold mb-2">Your request text</label><textarea id="request-copy" readOnly value={requestText} rows={7}
                      onFocus={(e) => e.currentTarget.select()} className="w-full p-3 rounded-xl border border-brand-mist text-sm text-brand-text" /></div>}
                  </div>
                </div>
              </fieldset>
              <p role="status" aria-live="polite" className="mt-6 text-sm text-brand-text">{feedback}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
