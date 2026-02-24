// src/components/BarcodeScanner.tsx
import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function BarcodeScanner() {
  const [scanResult, setScanResult] = useState<string | null>(null);

  useEffect(() => {
    // Configuración del escáner
    const scanner = new Html5QrcodeScanner(
      "reader", 
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    );

    // Función al leer exitosamente
    scanner.render((decodedText) => {
      setScanResult(decodedText);
      scanner.clear(); // Detener escaneo tras leer
    });

    // Limpieza al desmontar el componente
    return () => {
      scanner.clear().catch(() => {}); 
    };
  }, []);

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
      <div id="reader" style={{ width: '100%' }}></div>
      
      {scanResult && (
        <div style={{ marginTop: '20px', padding: '10px', background: '#e0f7fa', borderRadius: '8px' }}>
          <h3>¡Código Detectado!</h3>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{scanResult}</p>
          <button 
            onClick={() => { setScanResult(null); window.location.reload(); }}
            style={{ padding: '8px 16px', cursor: 'pointer' }}
          >
            Escanear otro
          </button>
        </div>
      )}
    </div>
  );
}