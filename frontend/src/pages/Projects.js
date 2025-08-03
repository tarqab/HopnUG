import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faArrowRight, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { API_ENDPOINTS } from '../config/api';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.projects);
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await response.json();
        setProjects(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        // Fallback to static data if API fails
        setProjects([
          {
            id: 1,
            name: 'E-commerce Platform',
            category: 'Web Development',
            description: 'Full-featured online shopping platform',
            image: 'project1.jpg',
            type: 'Commercial'
          },
          {
            id: 2,
            name: 'Healthcare App',
            category: 'Mobile Development',
            description: 'Patient management system',
            image: 'project2.jpg',
            type: 'Healthcare'
          },
          {
            id: 3,
            name: 'AI Chatbot',
            category: 'AI Integration',
            description: 'Intelligent customer service bot',
            image: 'project3.jpg',
            type: 'AI'
          },
          {
            id: 4,
            name: 'Cloud Migration',
            category: 'Cloud Solutions',
            description: 'Legacy system modernization',
            image: 'project4.jpg',
            type: 'Infrastructure'
          }
        ]);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  if (loading) {
    return (
      <div className="projects-container">
        <div className="loading">Loading projects...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="projects-container">
        <div className="error">Error loading projects: {error}</div>
      </div>
    );
  }

  return (
    <div className="projects">
      {/* Hero Section */}
      <section className="projects-hero">
        <div className="container">
          <h1>Our Projects</h1>
          <p className="hero-subtitle">
            Discover our innovative solutions that have transformed businesses and industries
            across different sectors and technologies.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="filters-section">
        <div className="container">
          <div className="filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Projects
            </button>
            <button
              className={`filter-btn ${filter === 'Web Development' ? 'active' : ''}`}
              onClick={() => setFilter('Web Development')}
            >
              Web Development
            </button>
            <button
              className={`filter-btn ${filter === 'Mobile Development' ? 'active' : ''}`}
              onClick={() => setFilter('Mobile Development')}
            >
              Mobile Development
            </button>
            <button
              className={`filter-btn ${filter === 'AI Integration' ? 'active' : ''}`}
              onClick={() => setFilter('AI Integration')}
            >
              AI Integration
            </button>
            <button
              className={`filter-btn ${filter === 'Cloud Solutions' ? 'active' : ''}`}
              onClick={() => setFilter('Cloud Solutions')}
            >
              Cloud Solutions
            </button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section">
        <div className="container">
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card" onClick={() => openProjectModal(project)}>
                <div className="project-image">
                  <img
                    src={project.image || 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'}
                    alt={project.name}
                  />
                  <div className="project-overlay">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-type">
                    <strong>Type:</strong> {project.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeProjectModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeProjectModal}>
              <FontAwesomeIcon icon={faExternalLinkAlt} />
            </button>
            <div className="modal-header">
              <div className="modal-image">
                <img
                  src={selectedProject.image || 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'}
                  alt={selectedProject.name}
                />
              </div>
              <div className="modal-title">
                <h2>{selectedProject.name}</h2>
                <p>{selectedProject.description}</p>
                <div className="project-details">
                  <div className="detail">
                    <strong>Category:</strong> {selectedProject.category}
                  </div>
                  <div className="detail">
                    <strong>Type:</strong> {selectedProject.type}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <h3>Project Overview</h3>
              <p>{selectedProject.description}</p>
              <div className="modal-cta">
                <button className="btn btn-primary">
                  View Project
                  <FontAwesomeIcon icon={faExternalLinkAlt} />
                </button>
                <button className="btn btn-secondary" onClick={closeProjectModal}>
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

export default Projects; 