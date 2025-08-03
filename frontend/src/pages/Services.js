import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faTimes, faCheck } from '@fortawesome/free-solid-svg-icons';
import { API_ENDPOINTS } from '../config/api';
import './Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch services from API
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.services);
        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }
        const data = await response.json();
        setServices(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        // Fallback to static data if API fails
        setServices([
          {
            id: 1,
            title: 'Digital Twins',
            description: 'Create virtual replicas of physical systems for real-time monitoring, predictive maintenance, and optimization.',
            icon: 'fas fa-cube',
            features: [
              'Real-time system monitoring',
              'Predictive maintenance alerts',
              'Performance optimization',
              '3D visualization',
              'IoT integration'
            ],
            image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
            color: '#667eea'
          },
          {
            id: 2,
            title: 'AI Solutions',
            description: 'Cutting-edge artificial intelligence solutions tailored to your business needs and industry requirements.',
            icon: 'fas fa-robot',
            features: [
              'Machine learning models',
              'Natural language processing',
              'Computer vision',
              'Predictive analytics',
              'Automated decision making'
            ],
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            color: '#4ecdc4'
          },
          {
            id: 3,
            title: 'Software Prototyping',
            description: 'Rapid development of software prototypes to validate ideas and accelerate your product development cycle.',
            icon: 'fas fa-code',
            features: [
              'Rapid prototyping',
              'User experience design',
              'Interactive mockups',
              'Feedback integration',
              'Iterative development'
            ],
            image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
            color: '#ff6b6b'
          },
          {
            id: 4,
            title: 'Consulting',
            description: 'Expert guidance on technology strategy, digital transformation, and implementation of innovative solutions.',
            icon: 'fas fa-chart-line',
            features: [
              'Technology strategy',
              'Digital transformation',
              'Process optimization',
              'Change management',
              'Performance analysis'
            ],
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            color: '#45b7d1'
          }
        ]);
      }
    };

    fetchServices();
  }, []);

  const openModal = (service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  if (loading) {
    return (
      <div className="services-container">
        <div className="loading">Loading services...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="services-container">
        <div className="error">Error loading services: {error}</div>
      </div>
    );
  }

  return (
    <div className="services-container">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>Discover our comprehensive range of innovative solutions</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card" onClick={() => openModal(service)}>
            <div className="service-image">
              <img src={service.image || 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'} alt={service.title} />
              <div className="service-overlay">
                <FontAwesomeIcon icon={faArrowRight} />
              </div>
            </div>
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-icon">
                <i className={service.icon || 'fas fa-cog'}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <div className="modal-header">
              <h2>{selectedService.title}</h2>
              <p>{selectedService.description}</p>
            </div>
            <div className="modal-features">
              <h3>Key Features</h3>
              <ul>
                {selectedService.features ? selectedService.features.map((feature, index) => (
                  <li key={index}>
                    <FontAwesomeIcon icon={faCheck} />
                    {feature}
                  </li>
                )) : (
                  <li>Features coming soon...</li>
                )}
              </ul>
            </div>
            <div className="modal-cta">
              <button className="cta-button">
                Learn More
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services; 