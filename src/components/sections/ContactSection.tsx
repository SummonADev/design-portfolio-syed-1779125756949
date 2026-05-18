import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { Send, Mail, MapPin, MessageSquare } from 'lucide-react';
import styles from '@/components/sections/ContactSection.module.css';
import clsx from 'clsx';

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactSection() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container} ref={ref as React.RefObject<HTMLDivElement>}>
        <div className={clsx(styles.header, inView && styles.visible)}>
          <p className={styles.label}>Contact</p>
          <h2 className={styles.heading}>Let's work together</h2>
          <p className={styles.sub}>Have a project in mind? I'd love to hear about it.</p>
        </div>
        <div className={clsx(styles.content, inView && styles.visible)}>
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><Mail size={18} /></div>
              <div>
                <p className={styles.infoLabel}>Email</p>
                <p className={styles.infoValue}>alex@example.com</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><MapPin size={18} /></div>
              <div>
                <p className={styles.infoLabel}>Location</p>
                <p className={styles.infoValue}>San Francisco, CA</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><MessageSquare size={18} /></div>
              <div>
                <p className={styles.infoLabel}>Response Time</p>
                <p className={styles.infoValue}>Within 24 hours</p>
              </div>
            </div>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            {status === 'sent' ? (
              <div className={styles.successMsg}>
                <Send size={32} />
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
                <button type="button" className={styles.resetBtn} onClick={() => setStatus('idle')}>
                  Send another
                </button>
              </div>
            ) : (
              <>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Name</label>
                    <input
                      className={styles.input}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Email</label>
                    <input
                      className={styles.input}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.fieldLabel}>Message</label>
                  <textarea
                    className={clsx(styles.input, styles.textarea)}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <span>Sending...</span>
                  ) : (
                    <><Send size={16} /><span>Send Message</span></>
                  )}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
