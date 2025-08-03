import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faMapMarkerAlt, faClock, faUsers, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import './Careers.css';

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const jobs = [
    {
      id: 1,
      title: 'Senior AI Engineer',
      department: 'AI & Machine Learning',
      location: 'Berlin, Germany',
      type: 'Full-time',
      experience: '5+ years',
      description: 'We are looking for a Senior AI Engineer to lead our machine learning initiatives and develop cutting-edge AI solutions.',
      requirements: [
      'Strong background in machine learning and deep learning',
      'Experience with Python, TensorFlow, and PyTorch',
      'Knowledge of cloud platforms (AWS, Azure, GCP)',
      'Experience with MLOps and model deployment',
      'Excellent problem-solving and communication skills'
      ],
      responsibilities: [
        'Design and implement AI/ML solutions',
        'Lead technical projects and mentor junior engineers',
        'Collaborate with cross-functional teams',
        'Stay updated with latest AI/ML trends',
        'Contribute to technical architecture decisions'
      ]
    },
    {
      id: 2,
      title: 'Full-Stack Developer',
      department: 'Software Development',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Join our development team to build scalable web applications and innovative software solutions.',
      requirements: [
        'Proficiency in React, Node.js, and TypeScript',
        'Experience with cloud platforms and DevOps',
        'Knowledge of database design and optimization',
        'Understanding of RESTful APIs and microservices',
        'Strong problem-solving and teamwork skills'
      ],
      responsibilities: [
        'Develop and maintain web applications',
        'Collaborate with design and product teams',
        'Write clean, maintainable code',
        'Participate in code reviews and technical discussions',
        'Contribute to technical documentation'
      ]
    },
    {
      id: 3,
      title: 'Product Manager',
      department: 'Product Management',
      location: 'Berlin, Germany',
      type: 'Full-time',
      experience: '4+ years',
      description: 'Drive product strategy and lead the development of innovative technology solutions.',
      requirements: [
        'Experience in product management for B2B SaaS',
        'Strong analytical and strategic thinking',
        'Excellent communication and leadership skills',
        'Understanding of technology and market trends',
        'Experience with agile methodologies'
      ],
      responsibilities: [
        'Define product strategy and roadmap',
        'Work closely with engineering and design teams',
        'Conduct market research and competitive analysis',
        'Gather and prioritize customer requirements',
        'Monitor product performance and metrics'
      ]
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Build and maintain our cloud infrastructure and deployment pipelines.',
      requirements: [
        'Experience with AWS, Docker, and Kubernetes',
        'Knowledge of CI/CD pipelines and automation',
        'Understanding of monitoring and logging tools',
        'Experience with infrastructure as code',
        'Strong troubleshooting and problem-solving skills'
      ],
      responsibilities: [
        'Manage cloud infrastructure and services',
        'Automate deployment and scaling processes',
        'Monitor system performance and security',
        'Collaborate with development teams',
        'Implement best practices for DevOps'
      ]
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
    console.log('Application submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const openJobModal = (job) => {
    setSelectedJob(job);
  };

  const closeJobModal = () => {
    setSelectedJob(null);
  };

  return (
    <div className="careers">
      {/* Hero Section */}
      <section className="careers-hero">
        <div className="container">
          <h1>Join Our Team</h1>
          <p className="hero-subtitle">
            Be part of a dynamic team that's shaping the future of technology. 
            We're looking for passionate individuals who want to make a difference.
          </p>
        </div>
      </section>

      {/* Job Listings */}
      <section className="jobs-section">
        <div className="container">
          <h2>Open Positions</h2>
          <div className="jobs-grid">
            {jobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <div className="job-meta">
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faBriefcase} />
                      <span>{job.department}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      <span>{job.location}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faClock} />
                      <span>{job.type}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faUsers} />
                      <span>{job.experience}</span>
                    </div>
                  </div>
                </div>
                <p className="job-description">{job.description}</p>
                <button 
                  className="job-cta"
                  onClick={() => openJobModal(job)}
                >
                  View Details
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="application-section">
        <div className="container">
          <div className="application-content">
            <div className="application-info">
              <h2>Apply Now</h2>
              <p>
                Ready to join our team? Submit your application and we'll get back to you 
                within a week. We're excited to hear from you!
              </p>
              <div className="application-benefits">
                <div className="benefit">
                  <FontAwesomeIcon icon={faUsers} />
                  <span>Collaborative Environment</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faBriefcase} />
                  <span>Career Growth</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faClock} />
                  <span>Flexible Work</span>
                </div>
                <div className="benefit">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  <span>Remote Options</span>
                </div>
              </div>
            </div>

            {!isSubmitted ? (
              <form className="application-form" onSubmit={handleSubmit}>
                <div className="form-row">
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
                </div>

                <div className="form-row">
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
                  <div className="form-group">
                    <label htmlFor="position">Position of Interest *</label>
                    <select
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a position</option>
                      {jobs.map(job => (
                        <option key={job.id} value={job.title}>{job.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="experience">Years of Experience *</label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Cover Letter / Additional Information</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Tell us about your background, skills, and why you're interested in joining our team..."
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Submit Application
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </form>
            ) : (
              <div className="success-message">
                <div className="success-icon">
                  <FontAwesomeIcon icon={faBriefcase} />
                </div>
                <h3>Application Submitted!</h3>
                <p>
                  Thank you for your interest in joining our team. We've received your 
                  application and will review it carefully. We'll contact you within a week.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Job Modal */}
      {selectedJob && (
        <div className="job-modal-overlay" onClick={closeJobModal}>
          <div className="job-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeJobModal}>
              ×
            </button>
            <div className="modal-content">
              <div className="modal-header">
                <h2>{selectedJob.title}</h2>
                <div className="modal-meta">
                  <span>{selectedJob.department}</span>
                  <span>{selectedJob.location}</span>
                  <span>{selectedJob.type}</span>
                  <span>{selectedJob.experience}</span>
                </div>
              </div>
              
              <div className="modal-body">
                <div className="modal-section">
                  <h3>Job Description</h3>
                  <p>{selectedJob.description}</p>
                </div>
                
                <div className="modal-section">
                  <h3>Requirements</h3>
                  <ul>
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="modal-section">
                  <h3>Responsibilities</h3>
                  <ul>
                    {selectedJob.responsibilities.map((resp, index) => (
                      <li key={index}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="modal-apply-btn">
                  Apply for this Position
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
                <button className="modal-close-btn" onClick={closeJobModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers; 