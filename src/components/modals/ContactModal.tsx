import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES } from '../../data/portfolioData';
import {
  ContactFormErrors,
  ContactFormInput,
  validateContactForm,
} from '../../utils/portfolioMath';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProjectType?: string;
}

export function ContactModal({
  isOpen,
  onClose,
  defaultProjectType = '3D Modeling',
}: ContactModalProps) {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    projectType: defaultProjectType,
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, projectType: defaultProjectType }));
  }, [defaultProjectType]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      projectType: defaultProjectType,
      message: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={handleResetAndClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none"
                >
                  Let&rsquo;s Talk
                </h2>
                <p className="text-sm text-[#D7E2EA]/70 mt-2 font-light">
                  Share your timeline and visual goals to start a project with Jack.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-[#D7E2EA] flex items-center justify-center">
                  <Check className="w-7 h-7 text-[#D7E2EA]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-[#D7E2EA]">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#D7E2EA]/75 max-w-sm leading-relaxed font-light">
                  Thanks, {form.name.trim()}. Your {form.projectType} inquiry has been logged for review.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-2 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Rivera"
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141416] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                  />
                  {errors.name ? (
                    <p className="text-xs text-[#F87171] mt-1">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@studio.com"
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141416] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                  />
                  {errors.email ? (
                    <p className="text-xs text-[#F87171] mt-1">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5"
                  >
                    Service
                  </label>
                  <select
                    id="contact-service"
                    value={form.projectType}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, projectType: e.target.value }))
                    }
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141416] px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#D7E2EA]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.number} value={service.name}>
                        {service.number} - {service.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about the 3D visuals, deliverables, and schedule..."
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#141416] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA] resize-none"
                  />
                  {errors.message ? (
                    <p className="text-xs text-[#F87171] mt-1">{errors.message}</p>
                  ) : null}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-full border border-[#D7E2EA]/30 px-6 py-3 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 text-xs sm:text-sm cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
