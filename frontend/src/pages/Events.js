import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faMapMarkerAlt, faClock, faUsers, faFilter, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import './Events.css';

const Events = () => {
  const [filter, setFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      id: 1,
      title: 'AI in Business Summit 2024',
      date: '2024-03-15',
      time: '09:00 - 17:00',
      location: 'Berlin Conference Center',
      type: 'offline',
      category: 'AI',
      description: 'Join industry leaders and AI experts for a comprehensive exploration of artificial intelligence in modern business.',
      attendees: 250,
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
      registrationOpen: true
    },
    {
      id: 2,
      title: 'Digital Transformation Workshop',
      date: '2024-03-22',
      time: '14:00 - 18:00',
      location: 'Online',
      type: 'online',
      category: 'Education',
      description: 'Learn practical strategies for implementing digital transformation in your organization.',
      attendees: 150,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      registrationOpen: true
    },
    {
      id: 3,
      title: 'Smart Cities Conference',
      date: '2024-04-10',
      time: '10:00 - 16:00',
      location: 'Munich Tech Hub',
      type: 'offline',
      category: 'Smart Cities',
      description: 'Explore the future of urban development with smart city technologies and IoT solutions.',
      attendees: 300,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      registrationOpen: true
    },
    {
      id: 4,
      title: 'Startup Innovation Meetup',
      date: '2024-02-28',
      time: '19:00 - 22:00',
      location: 'Hamburg Startup Hub',
      type: 'offline',
      category: 'Innovation',
      description: 'Connect with fellow entrepreneurs and share innovative ideas in a collaborative environment.',
      attendees: 80,
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
      registrationOpen: false
    },
    {
      id: 5,
      title: 'Web Development Bootcamp',
      date: '2024-04-05',
      time: '09:00 - 17:00',
      location: 'Online',
      type: 'online',
      category: 'Education',
      description: 'Intensive one-day bootcamp covering modern web development technologies and best practices.',
      attendees: 200,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      registrationOpen: true
    },
    {
      id: 6,
      title: 'Sustainability Tech Forum',
      date: '2024-03-08',
      time: '13:00 - 18:00',
      location: 'Frankfurt Green Tech Center',
      type: 'offline',
      category: 'Sustainability',
      description: 'Discover sustainable technology solutions and their impact on business and environment.',
      attendees: 120,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      registrationOpen: false
    }
  ];

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    if (filter === 'online') return event.type === 'online';
    if (filter === 'offline') return event.type === 'offline';
    return event.category === filter;
  });

  const upcomingEvents = filteredEvents.filter(event => new Date(event.date) >= new Date());
  const pastEvents = filteredEvents.filter(event => new Date(event.date) < new Date());

  const openEventModal = (event) => {
    setSelectedEvent(event);
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="events">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="container">
          <h1>Events & Workshops</h1>
          <p className="hero-subtitle">
            Join us for inspiring events, workshops, and conferences that bring together
            innovators, thought leaders, and technology enthusiasts.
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
              All Events
            </button>
            <button
              className={`filter-btn ${filter === 'online' ? 'active' : ''}`}
              onClick={() => setFilter('online')}
            >
              Online
            </button>
            <button
              className={`filter-btn ${filter === 'offline' ? 'active' : ''}`}
              onClick={() => setFilter('offline')}
            >
              Offline
            </button>
            <button
              className={`filter-btn ${filter === 'AI' ? 'active' : ''}`}
              onClick={() => setFilter('AI')}
            >
              AI
            </button>
            <button
              className={`filter-btn ${filter === 'Education' ? 'active' : ''}`}
              onClick={() => setFilter('Education')}
            >
              Education
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="upcoming-events">
        <div className="container">
          <h2>Upcoming Events</h2>
          <div className="events-grid">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <div className="event-badge">
                    {event.type === 'online' ? 'Online' : 'Offline'}
                  </div>
                </div>
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <div className="event-meta">
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faCalendarAlt} />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faClock} />
                      <span>{event.time}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      <span>{event.location}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faUsers} />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <button
                    className={`event-cta ${!event.registrationOpen ? 'disabled' : ''}`}
                    onClick={() => openEventModal(event)}
                    disabled={!event.registrationOpen}
                  >
                    {event.registrationOpen ? 'Register Now' : 'Registration Closed'}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="past-events">
        <div className="container">
          <h2>Past Events</h2>
          <div className="events-grid">
            {pastEvents.map((event) => (
              <div key={event.id} className="event-card past">
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <div className="event-badge past">Past Event</div>
                </div>
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <div className="event-meta">
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faCalendarAlt} />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faClock} />
                      <span>{event.time}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      <span>{event.location}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faUsers} />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <button
                    className="event-cta past"
                    onClick={() => openEventModal(event)}
                  >
                    View Details
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Modal */}
      {selectedEvent && (
        <div className="event-modal-overlay" onClick={closeEventModal}>
          <div className="event-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeEventModal}>
              ×
            </button>
            <div className="modal-content">
              <div className="modal-image">
                <img src={selectedEvent.image} alt={selectedEvent.title} />
              </div>
              <div className="modal-info">
                <h2>{selectedEvent.title}</h2>
                <div className="modal-meta">
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                    <span>{formatDate(selectedEvent.date)}</span>
                  </div>
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{selectedEvent.attendees} attendees</span>
                  </div>
                </div>
                <p className="modal-description">{selectedEvent.description}</p>
                {selectedEvent.registrationOpen && new Date(selectedEvent.date) >= new Date() ? (
                  <button className="modal-register">
                    Register for Event
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                ) : (
                  <p className="registration-closed">Registration is closed for this event.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events; 