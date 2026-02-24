// src/components/BarcodeScanner.tsx
import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function BarcodeScanner() {
  const [scanResult, setScanResult] = useState<string | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader", 
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    // Función de éxito
    const onScanSuccess = (decodedText: string) => {
      setScanResult(decodedText);
      scanner.clear();
    };

    // Función de error (requerida por TypeScript)
    const onScanError = (error: any) => {
      // Ignoramos los errores mientras busca para no saturar la consola
    };

    // Ahora pasamos los 2 argumentos correctamente
    scanner.render(onScanSuccess, onScanError);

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