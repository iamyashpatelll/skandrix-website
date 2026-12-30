import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/sonner';
import { toast } from 'sonner';
import { Mail, Calendar, CheckCircle2, Phone } from 'lucide-react';

// Web3Forms access keys are public by design: they only allow sending to our inbox.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY || '9af935b8-047a-45f4-a776-d1e07c582942';

const Connect = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [botcheck, setBotcheck] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Sends the message to Skandrix's inbox through Web3Forms.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New message from Skandrix website: ${formData.name}`,
          from_name: 'Skandrix website',
          replyto: formData.email,
          botcheck,
          Name: formData.name,
          Email: formData.email,
          Message: formData.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);

      toast.success('Message sent successfully! We\'ll be in touch soon.');
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 3000);
    } catch (err) {
      console.error('Message failed to send:', err);
      toast.error('Sorry, your message could not be sent. Please try again or email business@skandrix.com.');
    } finally {
      setIsSending(false);
    }
  };

  const trustPoints = [
    'Response within 24 hours',
    'No sales pressure, just conversation',
    'Strategic insights from day one',
    'Direct access to senior team'
  ];

  return (
    <div className="min-h-screen">
      <Toaster position="top-center" />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Let's Build Something Extraordinary, Together.
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Whether you have a clear vision or just a spark of an idea, we're here to listen, guide, and partner with you.
          </p>
        </div>
      </section>

      {/* Trust Bullets */}
      <section className="pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trustPoints.map((point, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="flex-shrink-0" />
                <span className="text-gray-700">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Options & Form */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Email Us</h3>
                    <a
                      href="mailto:business@skandrix.com"
                      className="text-gray-600 hover:text-black transition-colors"
                    >
                      business@skandrix.com
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Call Us</h3>
                    <a
                      href="tel:+917046664922"
                      className="text-gray-600 hover:text-black transition-colors"
                    >
                      +91 70466 64922
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Book a Call</h3>
                    <a
                      href="https://calendly.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-black transition-colors"
                    >
                      Schedule a meeting
                    </a>
                  </div>
                </CardContent>
              </Card>

              <div className="pt-6">
                <p className="text-sm text-gray-500 italic leading-relaxed">
                  "No bots. No endless wait times. Real conversations with real people."
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-2xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Your Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your project, idea, or challenge..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="resize-none"
                      />
                    </div>

                    <input type="checkbox" name="botcheck" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full text-base"
                      disabled={isSubmitted || isSending}
                    >
                      {isSending ? 'Sending…' : isSubmitted ? 'Message Sent!' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Your success is our mission
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Every conversation starts with understanding. We'll take the time to learn about your vision, challenges, and goals before proposing any solutions. That's the Skandrix difference.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Connect;
