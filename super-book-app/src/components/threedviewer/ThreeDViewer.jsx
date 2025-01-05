import React from 'react';

function ThreeDViewer() {
  return (
    <div className="three-d-viewer">
      <iframe
        src={import.meta.env.VITE_3D_MODULE_URL}
        title="3D Surgery Floor Viewer"
        width="100%"
        height="600px"
        style={{
          border: 'none',
          borderRadius: '8px',
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}
      />
    </div>
  );
}

export default ThreeDViewer;