import { useEffect, useRef, useState } from "react";
import QrScanner from "qr-scanner";
import { Button } from "../button";
import { Card } from "../card";

export const QRCodeScanner = ({ onScan, onError }) => {
  const videoRef = useRef(null);
  const scannerRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    QrScanner.hasCamera().then(setHasCamera);

    return () => {
      if (scannerRef.current) {
        scannerRef.current.destroy();
      }
    };
  }, []);

  const startScanning = async () => {
    if (!videoRef.current) return;

    try {
      scannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          onScan(result.data);
          stopScanning();
        },
        {
          returnDetailedScanResult: true,
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      );

      await scannerRef.current.start();
      setIsScanning(true);
    } catch (error) {
      if (onError && error instanceof Error) {
        onError(error);
      }
    }
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.destroy();
      scannerRef.current = null;
      setIsScanning(false);
    }
  };

  if (!hasCamera) {
    return (
      <Card className="p-4 bg-muted/40">
        <p className="text-sm text-muted-foreground">
          No camera detected on this device. You can still enter a Batch ID or click any sample batch below.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden bg-black/5">
          <video ref={videoRef} className="w-full h-full object-cover" />
        </div>
        <div className="flex gap-2">
          {!isScanning ? (
            <Button onClick={startScanning} variant="default">
              Start Camera Scan
            </Button>
          ) : (
            <Button onClick={stopScanning} variant="destructive">
              Stop Scanning
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
