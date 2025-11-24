import React, { useState, useEffect } from "react";
import "./EditAppointmentModal.css";

export default function EditAppointmentModal({
  show,
  onClose,
  appointment,
  onSave,
}) {
  const [formData, setFormData] = useState({
    date: "",
    startTime: "",
    endTime: "",
    notes: "",
  });

  useEffect(() => {
    if (appointment) {
      const startTime = appointment.startTime || "";
      const endTime = appointment.endTime || "";
      setFormData({
        date: appointment.date || "",
        startTime: startTime,
        endTime: endTime,
        notes: appointment.notes || "",
      });
    }
  }, [appointment]);

  const handleSave = () => {
    if (
      formData.date &&
      formData.startTime &&
      formData.endTime &&
      formData.notes
    ) {
      onSave({
        ...appointment,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        time: `${formData.startTime} – ${formData.endTime}`,
        notes: formData.notes,
      });
    } else {
      alert("Please fill all fields!");
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <h3>Edit Appointment</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="input-group">
            <label>Date</label>
            <div className="input-field">
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
              {/* <span className="icon">📅</span> */}
            </div>
          </div>

          <div className="input-group-row">
            <div className="input-group">
              <label>Start Time</label>
              <div className="input-field">
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData({ ...formData, startTime: e.target.value })
                  }
                />
                {/* <span className="icon">⏰</span> */}
              </div>
            </div>

            <div className="input-group">
              <label>End Time</label>
              <div className="input-field">
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                />
                {/* <span className="icon">⏰</span> */}
              </div>
            </div>
          </div>

          <div className="input-group full-width">
            <label>Notes</label>
            <div className="input-field">
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Add notes for this appointment..."
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            CANCEL
          </button>
          <button className="apply-btn" onClick={handleSave}>
            SAVE
          </button>
        </div>
      </div>
    </div>
  );
}
