import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css';
import config from './config.js';

const EventManager = () => {
  const [events, setEvents] = useState([]);
  const [event, setEvent] = useState({ name: '', date: '', venue: '', description: '' });
  const [idToFetch, setIdToFetch] = useState('');
  const [fetchedEvent, setFetchedEvent] = useState(null);
  const [message, setMessage] = useState('');
  const [editMode, setEditMode] = useState(false);

  const baseUrl = config.url;

  useEffect(() => {
    fetchAllEvents();
  }, []);

  const fetchAllEvents = async () => {
    try {
      const res = await axios.get(`${baseUrl}/all`);
      setEvents(res.data);
    } catch (error) {
      setMessage('Failed to fetch events.');
    }
  };

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    for (let key in event) {
      if (!event[key] || event[key].toString().trim() === '') {
        setMessage(`Please fill out the ${key} field.`);
        return false;
      }
    }
    return true;
  };

  const addEvent = async () => {
    if (!validateForm()) return;
    try {
      // Do NOT send id when adding
      const { id, ...data } = event;
      await axios.post(`${baseUrl}/add`, data);
      setMessage('Event added successfully.');
      fetchAllEvents();
      resetForm();
    } catch (error) {
      setMessage('Error adding event: ' + (error.response?.data?.message || error.message));
    }
  };

  const updateEvent = async () => {
    if (!validateForm()) return;
    try {
      await axios.put(`${baseUrl}/update`, event);
      setMessage('Event updated successfully.');
      fetchAllEvents();
      resetForm();
    } catch (error) {
      setMessage('Error updating event.');
    }
  };

  const deleteEvent = async (id) => {
    try {
      const res = await axios.delete(`${baseUrl}/delete/${id}`);
      setMessage(res.data);
      fetchAllEvents();
    } catch (error) {
      setMessage('Error deleting event.');
    }
  };

  const getEventById = async () => {
    try {
      const res = await axios.get(`${baseUrl}/get/${idToFetch}`);
      setFetchedEvent(res.data);
      setMessage('');
    } catch (error) {
      setFetchedEvent(null);
      setMessage('Event not found.');
    }
  };

  const handleEdit = (evt) => {
    setEvent(evt);
    setEditMode(true);
    setMessage(`Editing event with ID ${evt.id}`);
  };

  const resetForm = () => {
    setEvent({ name: '', date: '', venue: '', description: '' });
    setEditMode(false);
  };

  return (
    <div className="student-container">
      {message && (
        <div className={`message-banner ${message.toLowerCase().includes('error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <h2>Event Management System</h2>

      <div>
        <h3>{editMode ? 'Edit Event' : 'Add Event'}</h3>
        <div className="form-grid">
          {editMode && <input type="number" name="id" placeholder="ID" value={event.id} onChange={handleChange} />}
          <input type="text" name="name" placeholder="Event Name" value={event.name} onChange={handleChange} />
          <input type="date" name="date" placeholder="Date" value={event.date} onChange={handleChange} />
          <input type="text" name="venue" placeholder="Venue" value={event.venue} onChange={handleChange} />
          <input type="text" name="description" placeholder="Description" value={event.description} onChange={handleChange} />
        </div>

        <div className="btn-group">
          {!editMode ? (
            <button className="btn-blue" onClick={addEvent}>Add Event</button>
          ) : (
            <>
              <button className="btn-green" onClick={updateEvent}>Update Event</button>
              <button className="btn-gray" onClick={resetForm}>Cancel</button>
            </>
          )}
        </div>
      </div>

      <div>
        <h3>Get Event By ID</h3>
        <input type="number" value={idToFetch} onChange={(e) => setIdToFetch(e.target.value)} placeholder="Enter ID" />
        <button className="btn-blue" onClick={getEventById}>Fetch</button>

        {fetchedEvent && (
  <div className="fetched-event">
    <h4>Event Found:</h4>
    <p><strong>ID:</strong> {fetchedEvent.id}</p>
    <p><strong>Name:</strong> {fetchedEvent.name}</p>
    <p><strong>Date:</strong> {fetchedEvent.date}</p>
    <p><strong>Venue:</strong> {fetchedEvent.venue}</p>
    <p><strong>Description:</strong> {fetchedEvent.description}</p>
  </div>
)}

      </div>

      <div>
        <h3>All Events</h3>
        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>name</th>
                  <th>date</th>
                  <th>venue</th>
                  <th>description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((evt) => (
                  <tr key={evt.id}>
                    <td>{evt.id}</td>
                    <td>{evt.name}</td>
                    <td>{evt.date}</td>
                    <td>{evt.venue}</td>
                    <td>{evt.description}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-green" onClick={() => handleEdit(evt)}>Edit</button>
                        <button className="btn-red" onClick={() => deleteEvent(evt.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventManager;
