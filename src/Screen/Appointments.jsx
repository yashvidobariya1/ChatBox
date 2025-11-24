import React, { useState } from "react";
import "./Appointments.css";
import { MdDelete, MdOutlineEdit } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import EditAppointmentModal from "./EditAppointmentModal";

const appointments = [
  {
    id: 1,
    date: "2024-10-28",
    startTime: "10:30",
    endTime: "11:00",
    notes:
      "This is a brief summary or description of the appointment's purpose.",
  },
  {
    id: 2,
    date: "2024-11-06",
    startTime: "14:00",
    endTime: "14:30",
    notes: "Follow-up meeting to discuss project milestones and deliverables.",
  },
  {
    id: 3,
    date: "2024-11-15",
    startTime: "09:00",
    endTime: "10:00",
    notes: "Quarterly review and planning session.",
  },
];

export default function Appointments() {
  const [appointmentsList, setAppointmentsList] = useState(appointments);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const Navigate = useNavigate();

  // Convert date → March 24, 2025
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Convert HH:mm → 10:30 AM
  const formatTime = (timeStr) => {
    const [hour, minute] = timeStr.split(":");
    const date = new Date();
    date.setHours(hour, minute);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  // Open Edit
  const handleOpenEdit = (appointment) => {
    setSelectedAppointment(appointment);
    setEditModalOpen(true);
  };

  // Save Update
  const handleSaveAppointment = (updatedAppointment) => {
    setAppointmentsList(
      appointmentsList.map((appt) =>
        appt.id === updatedAppointment.id ? updatedAppointment : appt
      )
    );
    setEditModalOpen(false);
    setSelectedAppointment(null);
  };

  // Delete
  const handleDeleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      setAppointmentsList(appointmentsList.filter((appt) => appt.id !== id));
    }
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="header">
        <div className="title-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
            className="avatar"
            alt="user"
          />
          <h2>My Appointments</h2>
        </div>
        <div className="app-button">
          <button className="btn light" onClick={() => Navigate("/")}>
            Back
          </button>
          <button className="btn light-cancel" onClick={() => Navigate("/")}>
            Close
          </button>
        </div>
      </div>

      <div className="card-container">
        {appointmentsList.length > 0 ? (
          appointmentsList.map((a) => (
            <div className="card" key={a.id}>
              <p className="label">Date</p>
              <p className="value">{formatDate(a.date)}</p>

              <p className="label">Time</p>
              <p className="value">
                {formatTime(a.startTime)} – {formatTime(a.endTime)}
              </p>

              <p className="label">Notes</p>
              <p className="value">{a.notes}</p>
              <div className="card-div">
                <div className="card-buttons">
                  <button
                    className="btn edit"
                    onClick={() => handleOpenEdit(a)}
                  >
                    <MdOutlineEdit /> Edit
                  </button>

                  <button
                    className="btn delete"
                    onClick={() => handleDeleteAppointment(a.id)}
                  >
                    <MdDelete /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-appointments">
            <p>No appointments available</p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <EditAppointmentModal
        show={editModalOpen}
        appointment={selectedAppointment}
        onClose={() => setEditModalOpen(false)}
        onSave={handleSaveAppointment}
      />
    </div>
  );
}
