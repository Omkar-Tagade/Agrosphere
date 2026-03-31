

import React, { useState } from 'react';
import './schemecard.css';

const SchemeCard = ({ scheme }) => {
  const [showModal, setShowModal] = useState(false);

  const { title, description, eligibility, benefits, documents_required, apply_link } = scheme;

  return (
    <>
      <div className="scheme-card">

        {/* HEADER */}
        <div className="scheme-header">
          <h3>{title}</h3>
        </div>

        {/* BODY */}
        <div className="scheme-body">
          <p>{description}</p>
        </div>

        {/* FOOTER */}
        <div className="scheme-footer">
          <button onClick={() => setShowModal(true)}>
            Learn More →
          </button>
        </div>

      </div>

      {showModal && (
        <div className="scheme-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="scheme-modal" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>{title}</h2>
              <button onClick={() => setShowModal(false)}>Close</button>
            </div>

            <div className="modal-body">

              <p><strong>Description:</strong> {description}</p>

              {eligibility && (
                <p><strong>Eligibility:</strong> {eligibility}</p>
              )}

              {benefits && (
                <p><strong>Benefits:</strong> {benefits}</p>
              )}

              {documents_required && (
                <p><strong>Documentation:</strong> {documents_required}</p>
              )}

              {apply_link && (
                <a href={apply_link} target="_blank" rel="noreferrer">
                  Official Scheme Link →
                </a>
              )}

            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default SchemeCard;