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
          <h3>Producto</h3>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{scanResult}</p>
          <div className="mt-5 p-4 bg-gray-50 rounded-lg border border-gray-100">
            <div className="flex justify-center items-center gap-3 mb-4">
              <span className="text-gray-600 text-base">Stock Actual:</span>
              <span className="text-2xl font-bold text-blue-600">120</span>
            </div>

            <div className="flex justify-center gap-3 mb-4">
              <button className="w-10 h-10 flex items-center justify-center text-xl font-bold rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition">
                -
              </button>
              <button className="w-10 h-10 flex items-center justify-center text-xl font-bold rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition">
                +
              </button>
            </div>

            <button className="w-full py-2.5 px-4 text-base font-bold border-none rounded-md bg-blue-600 text-white cursor-pointer hover:bg-blue-700 transition">
              Guardar Cambios
            </button>
          </div>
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