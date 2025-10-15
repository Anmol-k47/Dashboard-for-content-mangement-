import React from 'react';

const DebugInfo = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <button 
        onClick={() => setIsVisible(!isVisible)}
        style={{
          background: 'blue',
          color: 'white',
          border: 'none',
          padding: '5px 10px',
          borderRadius: '3px',
          cursor: 'pointer'
        }}
      >
        {isVisible ? 'Hide Debug' : 'Show Debug'}
      </button>
      
      {isVisible && (
        <div style={{ marginTop: '10px' }}>
          <div><strong>Environment:</strong> {process.env.NODE_ENV}</div>
          <div><strong>API URL:</strong> {process.env.REACT_APP_API_URL || 'Not set'}</div>
          <div><strong>User Agent:</strong> {navigator.userAgent.substring(0, 50)}...</div>
          <div><strong>Local Storage:</strong> {localStorage.getItem('isLoggedIn') || 'Not logged in'}</div>
          <div><strong>Current URL:</strong> {window.location.href}</div>
          <div><strong>React Version:</strong> {React.version}</div>
        </div>
      )}
    </div>
  );
};

export default DebugInfo;
