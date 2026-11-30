import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { QrCode, Search, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar.jsx";
import { QRCodeScanner } from "@/components/ui/QrScanner/QrScanner.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { STATUS_COLORS, useAgriChain } from "@/data/agrichainStore.js";

function extractBatchId(rawText) {
  const trimmed = (rawText || "").trim();
  if (!trimmed) return "";
  const match = trimmed.match(/\/trace\/([^/?#]+)/i);
  return match ? match[1].trim() : trimmed;
}

const ScanProduct = () => {
  const [batchId, setBatchId] = useState("");
  const navigate = useNavigate();
  const { batches } = useAgriChain();

  const handleScan = (result) => {
    const extracted = extractBatchId(result);
    if (extracted) {
      navigate(`/trace/${extracted}`);
    }
  };

  const handleError = (error) => {
    toast({
      variant: "destructive",
      title: "Error scanning QR code",
      description: error.message,
    });
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    const extracted = extractBatchId(batchId);
    if (extracted) {
      navigate(`/trace/${extracted}`);
    } else {
      toast({
        variant: "destructive",
        title: "Missing Batch ID",
        description: "Please enter a valid Batch ID (for example: BATCH001).",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Track Your Food&apos;s Journey</h1>
          <p className="text-muted-foreground">
            Scan a product QR code, enter a Batch ID, or pick any live batch below
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <QrCode className="h-5 w-5 text-primary" />
                Scan QR Code
              </CardTitle>
              <CardDescription>Point your camera at an AgriChain batch QR code</CardDescription>
            </CardHeader>
            <CardContent>
              <QRCodeScanner onScan={handleScan} onError={handleError} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Search className="h-5 w-5 text-primary" />
                Enter Batch ID Manually
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleManualSubmit} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="text"
                  placeholder="Enter Batch ID (e.g. BATCH001)"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">Track Product</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Live Batches in System</CardTitle>
              <CardDescription>
                Click any batch to inspect its current farm-to-fork timeline
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {batches.map((batch) => (
                <Link
                  key={batch.id}
                  to={`/trace/${batch.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border hover:bg-secondary/40 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-foreground">
                      {batch.name} <span className="text-muted-foreground font-normal">({batch.id})</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {batch.farmer} • {batch.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={STATUS_COLORS[batch.status] || ""}>{batch.status}</Badge>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScanProduct;
