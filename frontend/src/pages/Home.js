import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faBrain, faGraduationCap, faCalendarAlt, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import './Home.css';

const Home = () => {
    const coreOfferings = [
        {
            icon: faRocket,
            title: 'Software',
            description: 'Custom software solutions and prototyping for your business needs.',
            color: '#ff6b6b'
        },
        {
            icon: faBrain,
            title: 'AI Agents',
            description: 'Intelligent AI workers that automate and enhance your operations.',
            color: '#4ecdc4'
        },
        {
            icon: faGraduationCap,
            title: 'Education',
            description: 'Comprehensive training programs and learning management systems.',
            color: '#45b7d1'
        },
        {
            icon: faCalendarAlt,
            title: 'Events',
            description: 'Innovative events and workshops to connect and learn.',
            color: '#96ceb4'
        }
    ];

    const featuredServices = [
        {
            title: 'Digital Twins',
            description: 'Create virtual replicas of physical systems for monitoring and optimization.',
            image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'
        },
        {
            title: 'AI Solutions',
            description: 'Cutting-edge artificial intelligence solutions for modern businesses.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
        },
        {
            title: 'Smart Campus',
            description: 'Transform educational institutions with intelligent campus solutions.',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Hop into <span className="highlight">Innovation</span>
                        </h1>
                        <p className="hero-subtitle">
                            Transform your business with cutting-edge technology, AI solutions, and comprehensive education programs.
                            We help you leap into the future of digital transformation.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/request-demo" className="btn btn-primary">
                                Request Demo
                                <FontAwesomeIcon icon={faArrowRight} />
                            </Link>
                            <Link to="/services" className="btn btn-secondary">
                                Explore Services
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="hero-animation">
                            <div className="floating-card card-1">
                                <FontAwesomeIcon icon={faRocket} />
                                <span>Software</span>
                            </div>
                            <div className="floating-card card-2">
                                <FontAwesomeIcon icon={faBrain} />
                                <span>AI Agents</span>
                            </div>
                            <div className="floating-card card-3">
                                <FontAwesomeIcon icon={faGraduationCap} />
                                <span>Education</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Offerings */}
            <section className="core-offerings">
                <div className="container">
                    <h2 className="section-title">Our Core Offerings</h2>
                    <div className="offerings-grid">
                        {coreOfferings.map((offering, index) => (
                            <div key={index} className="offering-card" style={{ '--accent-color': offering.color }}>
                                <div className="offering-icon">
                                    <FontAwesomeIcon icon={offering.icon} />
                                </div>
                                <h3>{offering.title}</h3>
                                <p>{offering.description}</p>
                                <Link to={`/${offering.title.toLowerCase().replace(' ', '-')}`} className="learn-more">
                                    Learn More <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Services */}
            <section className="featured-services">
                <div className="container">
                    <h2 className="section-title">Featured Services</h2>
                    <div className="services-grid">
                        {featuredServices.map((service, index) => (
                            <div key={index} className="service-card">
                                <div className="service-image">
                                    <img src={service.image} alt={service.title} />
                                </div>
                                <div className="service-content">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <Link to="/services" className="service-link">
                                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Transform Your Business?</h2>
                        <p>Join hundreds of companies that have already hopped into the future with our innovative solutions.</p>
                        <Link to="/request-demo" className="btn btn-primary btn-large">
                            Request Your Demo Today
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home; 