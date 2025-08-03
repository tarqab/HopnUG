import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faLaptop, faUsers, faClock, faCheck, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import './Education.css';

const Education = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    program: '',
    message: ''
  });

  const programs = [
    {
      type: 'Bootcamp',
      title: 'Full-Stack Web Development',
      duration: '12 weeks',
      format: 'Intensive',
      description: 'Comprehensive bootcamp covering frontend and backend development with modern technologies.',
      features: ['React & Node.js', 'Database Design', 'API Development', 'Deployment', 'Career Support'],
      price: '€2,999',
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'
    },
    {
      type: 'Workshop',
      title: 'AI for Business Leaders',
      duration: '2 days',
      format: 'Interactive',
      description: 'Executive workshop on implementing AI strategies and understanding machine learning basics.',
      features: ['AI Strategy', 'Use Case Analysis', 'ROI Calculation', 'Implementation Planning', 'Hands-on Projects'],
      price: '€1,499',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
    },
    {
      type: 'LMS',
      title: 'Corporate Learning Platform',
      duration: 'Ongoing',
      format: 'Custom',
      description: 'Custom learning management system tailored to your organization\'s training needs.',
      features: ['Custom Content', 'Progress Tracking', 'Analytics Dashboard', 'Mobile Access', 'Integration APIs'],
      price: 'Custom',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop'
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
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      company: '',
      program: '',
      message: ''
    });
  };

  return (
    <div className="education">
      {/* Hero Section */}
      <section className="education-hero">
        <div className="container">
          <h1>Education & Training</h1>
          <p className="hero-subtitle">
            Transform your skills and knowledge with our comprehensive education programs,
            workshops, and learning management solutions.
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="programs-section">
        <div className="container">
          <h2>Our Programs</h2>
          <div className="programs-grid">
            {programs.map((program, index) => (
              <div key={index} className="program-card">
                <div className="program-image">
                  <img src={program.image} alt={program.title} />
                  <div className="program-badge">{program.type}</div>
                </div>
                <div className="program-content">
                  <h3>{program.title}</h3>
                  <div className="program-meta">
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faClock} />
                      <span>{program.duration}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faUsers} />
                      <span>{program.format}</span>
                    </div>
                  </div>
                  <p className="program-description">{program.description}</p>
                  <ul className="program-features">
                    {program.features.map((feature, idx) => (
                      <li key={idx}>
                        <FontAwesomeIcon icon={faCheck} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="program-price">
                    <span className="price">{program.price}</span>
                  </div>
                  <button className="program-cta">
                    Learn More
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="registration-section">
        <div className="container">
          <div className="registration-content">
            <div className="registration-info">
              <h2>Ready to Start Learning?</h2>
              <p>
                Join our education programs and take your career to the next level.
                Our expert instructors and comprehensive curriculum will help you achieve your goals.
              </p>
              <div className="registration-benefits">
                <div className="benefit">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>Expert Instructors</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>Hands-on Projects</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>Career Support</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>Flexible Learning</span>
                </div>
              </div>
            </div>
            <form className="registration-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="program">Program of Interest *</label>
                <select
                  id="program"
                  name="program"
                  value={formData.program}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a program</option>
                  <option value="fullstack">Full-Stack Web Development</option>
                  <option value="ai-business">AI for Business Leaders</option>
                  <option value="lms">Corporate Learning Platform</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Additional Information</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us about your learning goals..."
                />
              </div>
              <button type="submit" className="submit-btn">
                Request Information
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education; 