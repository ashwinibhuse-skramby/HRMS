import React from 'react';
import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import "../style.css";

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export default function Documents({ onNext, onBack }: any) {
  const files = [
    "Appointment Letter",
    "Salary Slips",
    "Relieving Letter",
    "Experience Letter",
  ];

  const handleFileChange = (label: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    console.log(`Uploaded ${label}:`, selectedFiles);
    // You can add more logic here (e.g., store files in state)
  };

  return (
    <div className="form-wrapper">
      <div className="grid-four">
        {files.map((label) => (
          <div className="upload-box" key={label}>
            <CloudUploadIcon sx={{ fontSize: 40, color: '#7A4FF3', mb: 1 }} />

            <p><strong>Upload {label}</strong></p>

            <Button
              component="label"
              variant="text"
              tabIndex={-1}
              sx={{ textTransform: 'none', color: '#7A4FF3', fontWeight: 500 }}
            >
              Drag & Drop or choose file
              <VisuallyHiddenInput
                type="file"
                onChange={(e) => handleFileChange(label, e)}
              />
            </Button>

            <p className="hint">Supported formats: .jpeg, .pdf</p>
          </div>
        ))}
      </div>

      <div className="button-row">
        <button className="secondary-btn" onClick={onBack}>Cancel</button>
        <button className="primary-btn" onClick={onNext}>Next</button>
      </div>
    </div>
  );
}
 