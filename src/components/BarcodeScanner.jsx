import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const BarcodeScanner = ({ onScanSuccess, onScanFailure }) => {
  const scannerRef = useRef(null);

  useEffect(() => {
    // We create the scanner instance on the "reader" element
    scannerRef.current = new Html5QrcodeScanner(
      "reader", 
      {
        fps: 10,
        qrbox: { width: 250, height: 150 },
        aspectRatio: 1.0,
      }, 
      false
    );

    // Render it and attach callbacks
    scannerRef.current.render(onScanSuccess, onScanFailure);

    // Cleanup function when the component unmounts
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(error => {
          console.error("Failed to clear html5QrcodeScanner. ", error);
        });
      }
    };
  }, [onScanSuccess, onScanFailure]);

  return (
    <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto', overflow: 'hidden' }}>
      <div id="reader"></div>
    </div>
  );
};

export default BarcodeScanner;
