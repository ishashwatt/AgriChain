import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Card } from "../card";
import { Button } from "../button";

export const QRGenerator = ({ batchId, productName }) => {
  const svgWrapperRef = useRef(null);
  const qrValue = `${window.location.origin}/trace/${batchId}`;

  const downloadQRCode = () => {
    const svg = svgWrapperRef.current?.querySelector("svg");
    if (!svg) return;

    const canvas = document.createElement("canvas");
    const svgData = new XMLSerializer().serializeToString(svg);
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);

      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `${productName}-${batchId}-QR.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <Card className="p-6 flex flex-col items-center gap-4">
      <h3 className="text-lg font-semibold">Product QR Code</h3>
      <div ref={svgWrapperRef} className="bg-white p-4 rounded-lg border">
        <QRCodeSVG
          value={qrValue}
          size={180}
          level="H"
          includeMargin={true}
        />
      </div>
      <div className="text-sm text-center text-muted-foreground">
        <p>Batch ID: {batchId}</p>
        <p>Product: {productName}</p>
      </div>
      <Button onClick={downloadQRCode} variant="outline" size="sm">
        Download QR Code
      </Button>
    </Card>
  );
};
