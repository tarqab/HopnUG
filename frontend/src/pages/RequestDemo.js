import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faArrowRight, faUpload } from '@fortawesome/free-solid-svg-icons';
import './RequestDemo.css';

const RequestDemo = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        interestedServices: [],
        message: '',
        gdprConsent: false
    });

    const [fileUpload, setFileUpload] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const services = [
        'Digital Twins',
        'AI Solutions',
        'Software Prototyping',
        'Consulting',
        'Smart Campus',
        'Logistics',
        'Real Estate Tech',
        'Education Tools',
        'Sustainability Technology',
        'AI Agents'
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleServiceChange = (service) => {
        setFormData(prev => ({
            ...prev,
            interestedServices: prev.interestedServices.includes(service)
                ? prev.interestedServices.filter(s => s !== service)
                : [...prev.interestedServices, service]
        }));
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        setFileUpload(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Demo request submitted:', formData, fileUpload);
        setIsSubmitted(true);
        // Reset form after submission
        setTimeout(() => {
            setFormData({
                fullName: '',
                company: '',
                email: '',
                phone: '',
                interestedServices: [],
                message: '',
                gdprConsent: false
            });
            setFileUpload(null);
            setIsSubmitted(false);
        }, 3000);
    };

    return (
        <div className="request-demo">
            {/* Hero Section */}
            <section className="demo-hero">
                <div className="container">
                    <h1>Request a Demo</h1>
                    <p className="hero-subtitle">
                        Experience our innovative solutions firsthand. Schedule a personalized demo
                        and discover how our technology can transform your business.
                    </p>
                </div>
            </section>

            {/* Demo Form */}
            <section className="demo-form-section">
                <div className="container">
                    <div className="form-content">
                        <div className="form-info">
                            <h2>Get Your Personalized Demo</h2>
                            <p>
                                Tell us about your business needs and we'll create a customized demo
                                showcasing the most relevant solutions for your organization.
                            </p>
                            <div className="demo-benefits">
                                <div className="benefit">
                                    <FontAwesomeIcon icon={faCheck} />
                                    <span>Personalized Demo</span>
                                </div>
                                <div className="benefit">
                                    <FontAwesomeIcon icon={faCheck} />
                                    <span>Expert Consultation</span>
                                </div>
                                <div className="benefit">
                                    <FontAwesomeIcon icon={faCheck} />
                                    <span>No Obligation</span>
                                </div>
                                <div className="benefit">
                                    <FontAwesomeIcon icon={faCheck} />
                                    <span>Follow-up Support</span>
                                </div>
                            </div>
                        </div>

                        {!isSubmitted ? (
                            <form className="demo-form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="fullName">Full Name *</label>
                                        <input
                                            type="text"
                                            id="fullName"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="company">Company *</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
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
                                        <label htmlFor="phone">Phone</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Interested Services *</label>
                                    <div className="services-grid">
                                        {services.map((service, index) => (
                                            <label key={index} className="service-checkbox">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.interestedServices.includes(service)}
                                                    onChange={() => handleServiceChange(service)}
                                                />
                                                <span className="checkmark"></span>
                                                {service}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Project Description / Requirements</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows="4"
                                        placeholder="Describe your project requirements, challenges, or specific needs..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="fileUpload">Additional Files (Optional)</label>
                                    <div className="file-upload">
                                        <input
                                            type="file"
                                            id="fileUpload"
                                            onChange={handleFileUpload}
                                            accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                                        />
                                        <label htmlFor="fileUpload" className="file-upload-label">
                                            <FontAwesomeIcon icon={faUpload} />
                                            <span>{fileUpload ? fileUpload.name : 'Choose File'}</span>
                                        </label>
                                    </div>
                                    <small>Accepted formats: PDF, DOC, PPT, TXT (Max 10MB)</small>
                                </div>

                                <div className="form-group">
                                    <label className="gdpr-label">
                                        <input
                                            type="checkbox"
                                            name="gdprConsent"
                                            checked={formData.gdprConsent}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <span className="checkmark"></span>
                                        I consent to the processing of my personal data in accordance with GDPR. *
                                    </label>
                                </div>

                                <button type="submit" className="submit-btn">
                                    Request Demo
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </button>
                            </form>
                        ) : (
                            <div className="success-message">
                                <div className="success-icon">
                                    <FontAwesomeIcon icon={faCheck} />
                                </div>
                                <h3>Thank You!</h3>
                                <p>
                                    Your demo request has been submitted successfully. Our team will contact
                                    you within 24 hours to schedule your personalized demo.
                                </p>
                                <div className="next-steps">
                                    <h4>What happens next?</h4>
                                    <ul>
                                        <li>We'll review your requirements</li>
                                        <li>Schedule a convenient time for your demo</li>
                                        <li>Prepare a customized presentation</li>
                                        <li>Follow up with additional resources</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RequestDemo; 