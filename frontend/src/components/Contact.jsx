import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, MessageCircle } from 'lucide-react';

const Contact = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: data.email,
      action: `mailto:${data.email}`,
      color: 'blue'
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: data.phone,
      action: `tel:${data.phone}`,
      color: 'green'
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: data.location,
      action: '#',
      color: 'purple'
    },
    {
      icon: <Linkedin size={20} />,
      label: 'LinkedIn',
      value: 'Connect with me',
      action: data.linkedin,
      color: 'blue'
    }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="label text-blue-400 mb-4 block">
            &gt; contact.connect()
          </span>
          <h2 className="section-title">
            Let's Build Something Amazing
          </h2>
          <p className="subtitle">
            Ready to collaborate? Let's discuss your next project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Get In Touch
              </h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm always interested in new opportunities and exciting projects. 
                Whether you're a startup looking to build your MVP, an established 
                company needing to scale, or just want to chat about technology, 
                I'd love to hear from you!
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.action}
                  target={method.label === 'LinkedIn' ? '_blank' : '_self'}
                  rel={method.label === 'LinkedIn' ? 'noopener noreferrer' : ''}
                  className={`flex items-center gap-4 p-4 border border-gray-700 hover:border-${method.color}-400 transition-all duration-300 group cursor-pointer bg-gradient-to-r from-gray-900/50 to-gray-800/50 hover:from-${method.color}-900/20 hover:to-${method.color}-800/20`}
                >
                  <div className={`p-3 bg-${method.color}-500/20 border border-${method.color}-500/30 rounded-lg group-hover:bg-${method.color}-500/30 transition-colors`}>
                    <div className={`text-${method.color}-400`}>
                      {method.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {method.label}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {method.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-gray-700">
              <h4 className="text-lg font-semibold text-white mb-4">
                Follow My Journey
              </h4>
              <div className="flex gap-4">
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
                >
                  <Linkedin size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href="https://github.com/vikupilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
                >
                  <Github size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href={`mailto:${data.email}`}
                  className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
                >
                  <Mail size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card bg-gradient-to-br from-gray-900/50 to-gray-800/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                <MessageCircle size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                Send Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-mono text-gray-400 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 bg-gray-800 border border-gray-600 focus:border-blue-400 text-white placeholder-gray-500 transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-mono text-gray-400 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 bg-gray-800 border border-gray-600 focus:border-blue-400 text-white placeholder-gray-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 bg-gray-800 border border-gray-600 focus:border-blue-400 text-white placeholder-gray-500 transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full p-3 bg-gray-800 border border-gray-600 focus:border-blue-400 text-white placeholder-gray-500 transition-colors resize-none"
                  placeholder="Tell me about your project, ideas, or just say hello!"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full btn-primary justify-center ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-700 text-center">
              <p className="text-gray-400 text-sm font-mono">
                Usually responds within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center card bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Start Your Next Project?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's turn your ideas into reality. From concept to deployment, 
            I'll help you build scalable, efficient, and user-friendly applications.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${data.email}?subject=Project Collaboration`}
              className="btn-primary"
            >
              <Mail size={16} />
              Start a Project
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Linkedin size={16} />
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;