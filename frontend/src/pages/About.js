import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faUsers, faBullseye, faHeart, faUser, faLinkedin } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin as faLinkedinBrand } from '@fortawesome/free-brands-svg-icons';
import './About.css';

const About = () => {
  const values = [
    {
      icon: faLightbulb,
      title: 'Innovation',
      description: 'We constantly push boundaries and explore new technologies to create cutting-edge solutions.'
    },
    {
      icon: faUsers,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships with our clients.'
    },
    {
      icon: faBullseye,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering the highest quality solutions.'
    },
    {
      icon: faHeart,
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and ethical practices in all our relationships.'
    }
  ];

  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      position: 'CEO & Founder',
      bio: 'Former AI researcher at MIT with 15+ years experience in software development and AI systems.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Marcus Weber',
      position: 'CTO',
      bio: 'Expert in cloud architecture and distributed systems with a passion for scalable solutions.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Elena Rodriguez',
      position: 'Head of Education',
      bio: 'Educational technology specialist with expertise in creating engaging learning experiences.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'David Kim',
      position: 'Lead AI Engineer',
      bio: 'Machine learning expert specializing in natural language processing and computer vision.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com'
    }
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Hopn_ug</h1>
          <p className="hero-subtitle">
            Pioneering the future of technology, AI, and education since 2020
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, Hopn_ug emerged from a simple yet powerful vision: to make cutting-edge technology
                accessible to businesses of all sizes. What started as a small team of passionate innovators has grown
                into a dynamic company that bridges the gap between complex technology and practical business solutions.
              </p>
              <p>
                Our journey began when our founder, Dr. Sarah Chen, recognized that many businesses were struggling
                to keep pace with rapidly evolving technology. Traditional software solutions were often too expensive,
                too complex, or too rigid for the modern business environment. This insight led to the creation of
                Hopn_ug - a company that would democratize access to advanced technology solutions.
              </p>
              <p>
                Today, we serve clients across Europe and beyond, helping them transform their operations through
                innovative software solutions, AI agents, and comprehensive education programs. Our commitment to
                excellence, innovation, and customer success remains at the heart of everything we do.
              </p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop" alt="Technology innovation" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <h3>Our Mission</h3>
              <p>
                To democratize access to advanced technology solutions, enabling businesses of all sizes to
                leverage the power of AI, software innovation, and digital transformation to achieve their goals.
              </p>
            </div>
            <div className="vision-card">
              <h3>Our Vision</h3>
              <p>
                To be the leading force in making cutting-edge technology accessible, practical, and transformative
                for businesses worldwide, creating a future where innovation is within everyone's reach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <FontAwesomeIcon icon={value.icon} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Bio */}
      <section className="founder-section">
        <div className="container">
          <div className="founder-content">
            <div className="founder-image">
              <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=500&fit=crop" alt="AI Technology" />
            </div>
            <div className="founder-text">
              <h2>Meet Our Founder</h2>
              <h3>Dr. Sarah Chen</h3>
              <p className="founder-title">CEO & Founder</p>
              <p>
                Dr. Sarah Chen is a visionary leader with over 15 years of experience in artificial intelligence
                and software development. Her journey began at MIT, where she conducted groundbreaking research
                in machine learning and natural language processing.
              </p>
              <p>
                After completing her PhD, Sarah worked with several Fortune 500 companies, helping them implement
                AI solutions that transformed their operations. However, she noticed that smaller businesses were
                often left behind due to the high costs and complexity of advanced technology solutions.
              </p>
              <p>
                This realization led to the founding of Hopn_ug in 2020. Sarah's vision was to create a company
                that would bridge the technology gap, making advanced AI and software solutions accessible to
                businesses of all sizes. Under her leadership, Hopn_ug has grown from a startup to a respected
                technology partner for companies across Europe.
              </p>
              <p>
                Sarah is passionate about education and believes that knowledge sharing is key to technological
                advancement. She regularly speaks at conferences and leads workshops on AI implementation and
                digital transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <h2>Our Team</h2>
          <p className="team-intro">
            Meet the passionate individuals who make Hopn_ug's vision a reality. Our diverse team brings together
            expertise in AI, software development, education, and business strategy.
          </p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-position">{member.position}</p>
                  <p className="member-bio">{member.bio}</p>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="member-linkedin">
                    <FontAwesomeIcon icon={faLinkedinBrand} />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 