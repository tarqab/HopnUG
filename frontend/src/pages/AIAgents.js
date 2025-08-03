import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRobot, faHeadset, faChartLine, faFileAlt, faCheck, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { API_ENDPOINTS } from '../config/api';
import './AIAgents.css';

const AIAgents = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    useCase: '',
    message: ''
  });

  const [aiAgents, setAiAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch AI agents from API
  useEffect(() => {
    const fetchAIAgents = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.aiAgents);
        if (!response.ok) {
          throw new Error('Failed to fetch AI agents');
        }
        const data = await response.json();
        setAiAgents(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        // Fallback to static data if API fails
        setAiAgents([
          {
            id: 1,
            name: 'Customer Support Bot',
            description: '24/7 customer support automation',
            use_case: 'Customer Service',
            pricing_smb: 99.00,
            pricing_enterprise: 299.00
          },
          {
            id: 2,
            name: 'Data Analysis Agent',
            description: 'Advanced data processing and insights',
            use_case: 'Analytics',
            pricing_smb: 149.00,
            pricing_enterprise: 499.00
          },
          {
            id: 3,
            name: 'Content Generator',
            description: 'AI-powered content creation',
            use_case: 'Marketing',
            pricing_smb: 79.00,
            pricing_enterprise: 199.00
          },
          {
            id: 4,
            name: 'Process Automation',
            description: 'Workflow automation and optimization',
            use_case: 'Operations',
            pricing_smb: 199.00,
            pricing_enterprise: 599.00
          }
        ]);
      }
    };

    fetchAIAgents();
  }, []);

  const useCases = [
    {
      icon: faHeadset,
      title: 'Customer Support',
      description: '24/7 intelligent customer service agents that handle inquiries, resolve issues, and provide personalized assistance.',
      features: ['Multi-language support', 'Ticket routing', 'Knowledge base integration', 'Sentiment analysis']
    },
    {
      icon: faChartLine,
      title: 'Data Analysis',
      description: 'AI agents that process large datasets, generate insights, and create comprehensive reports automatically.',
      features: ['Real-time analytics', 'Predictive modeling', 'Automated reporting', 'Data visualization']
    },
    {
      icon: faFileAlt,
      title: 'Content Creation',
      description: 'Intelligent content generation for marketing materials, reports, and documentation.',
      features: ['SEO optimization', 'Brand voice consistency', 'Multi-format output', 'Quality assurance']
    }
  ];

  const pricingPlans = [
    {
      name: 'SMB',
      price: '€19.99',
      period: 'month',
      description: 'Perfect for small to medium businesses',
      features: [
        '1 AI Agent',
        'Basic customization',
        'Email support',
        'Standard integrations',
        'Monthly reports'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '€49.99',
      period: 'month',
      description: 'Ideal for growing businesses',
      features: [
        '3 AI Agents',
        'Advanced customization',
        'Priority support',
        'Advanced integrations',
        'Weekly reports',
        'Custom training'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '€500',
      period: 'per agent/month',
      description: 'Custom solutions for large organizations',
      features: [
        'Unlimited AI Agents',
        'Full customization',
        'Dedicated support',
        'Custom integrations',
        'Real-time analytics',
        'On-premise options',
        'SLA guarantee'
      ],
      popular: false
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your request! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      company: '',
      useCase: '',
      message: ''
    });
  };

  if (loading) {
    return (
      <div className="ai-agents-container">
        <div className="loading">Loading AI agents...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ai-agents-container">
        <div className="error">Error loading AI agents: {error}</div>
      </div>
    );
  }

  return (
    <div className="ai-agents">
      {/* Hero Section */}
      <section className="ai-hero">
        <div className="container">
          <div className="hero-content">
            <h1>AI Agents</h1>
            <p className="hero-subtitle">
              Intelligent automation solutions that transform your business operations and enhance customer experiences
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Availability</span>
              </div>
              <div className="stat">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Accuracy</span>
              </div>
              <div className="stat">
                <span className="stat-number">50%</span>
                <span className="stat-label">Cost Reduction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agents Grid */}
      <section className="agents-section">
        <div className="container">
          <h2>Our AI Agents</h2>
          <div className="agents-grid">
            {aiAgents.map((agent) => (
              <div key={agent.id} className="agent-card">
                <div className="agent-icon">
                  <FontAwesomeIcon icon={faRobot} />
                </div>
                <h3>{agent.name}</h3>
                <p>{agent.description}</p>
                <div className="agent-use-case">
                  <strong>Use Case:</strong> {agent.use_case}
                </div>
                <div className="agent-pricing">
                  <div className="pricing-item">
                    <span className="price">€{agent.pricing_smb}</span>
                    <span className="period">SMB</span>
                  </div>
                  <div className="pricing-item">
                    <span className="price">€{agent.pricing_enterprise}</span>
                    <span className="period">Enterprise</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="use-cases-section">
        <div className="container">
          <h2>Use Cases</h2>
          <div className="use-cases-grid">
            {useCases.map((useCase, index) => (
              <div key={index} className="use-case-card">
                <div className="use-case-icon">
                  <FontAwesomeIcon icon={useCase.icon} />
                </div>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
                <ul className="features-list">
                  {useCase.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <FontAwesomeIcon icon={faCheck} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <h2>Pricing Plans</h2>
          <div className="pricing-grid">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="amount">{plan.price}</span>
                  <span className="period">/{plan.period}</span>
                </div>
                <p className="description">{plan.description}</p>
                <ul className="features-list">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <FontAwesomeIcon icon={faCheck} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary">
                  Get Started
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            <h2>Ready to Get Started?</h2>
            <p>Let's discuss how AI agents can transform your business</p>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company Name"
                  />
                </div>
                <div className="form-group">
                  <select
                    name="useCase"
                    value={formData.useCase}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Use Case</option>
                    <option value="customer-support">Customer Support</option>
                    <option value="data-analysis">Data Analysis</option>
                    <option value="content-creation">Content Creation</option>
                    <option value="process-automation">Process Automation</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your requirements..."
                  rows="4"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Request Consultation
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIAgents; 