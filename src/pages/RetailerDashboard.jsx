import { Link } from "react-router-dom";
import { Store, Package, QrCode, CheckCircle, ExternalLink } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar.jsx";
import { QRGenerator } from "@/components/ui/QrGenerator/QrGenerator.jsx";
import { BATCH_STATUS, STATUS_COLORS, useAgriChain } from "@/data/agrichainStore.js";

const RetailerDashboard = () => {
  const { batches, receiveBatch } = useAgriChain();

  const pendingReceival = batches.filter(
    (b) => b.status === BATCH_STATUS.TRANSFERRED_TO_RETAILER
  );
  const availableForSale = batches.filter(
    (b) => b.status === BATCH_STATUS.AVAILABLE_FOR_SALE
  );

  const handleMarkReceived = (batch) => {
    receiveBatch(batch.id, {
      retailer: batch.retailer || "Fresh Market Store",
    });
    toast({
      title: "Batch marked as received",
      description: `${batch.name} (${batch.id}) is now Available for Sale.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Retailer Dashboard</h1>
          <p className="text-muted-foreground">
            Accept incoming deliveries from distributors and provide live QR traceability to customers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Receival</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingReceival.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available for Sale</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{availableForSale.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">QR Codes Active</CardTitle>
              <QrCode className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{availableForSale.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Receival Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Pending Receival</CardTitle>
            <CardDescription>
              Products transferred by distributors awaiting retailer confirmation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingReceival.map((batch) => (
              <div
                key={batch.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 bg-secondary/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{batch.name}</h3>
                    <p className="text-muted-foreground text-sm">
                      From: {batch.farmer} via {batch.distributor || "Distributor"} • {batch.id} • {batch.quantity}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={STATUS_COLORS[batch.status]}>{batch.status}</Badge>
                  <Button
                    onClick={() => handleMarkReceived(batch)}
                    size="sm"
                    className="gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Accept &amp; Mark Received
                  </Button>
                </div>
              </div>
            ))}
            {pendingReceival.length === 0 && (
              <p className="text-muted-foreground text-center py-6">
                No products pending receival. Transfer a batch from the Distributor Dashboard.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Available for Sale Section */}
        <Card>
          <CardHeader>
            <CardTitle>Available for Sale</CardTitle>
            <CardDescription>
              Products verified and ready for customers with live traceability
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableForSale.map((batch) => (
              <div
                key={batch.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 bg-secondary/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-nature/10 rounded-lg flex items-center justify-center shrink-0">
                    <Store className="h-6 w-6 text-nature" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{batch.name}</h3>
                    <p className="text-muted-foreground text-sm">
                      From: {batch.farmer} • {batch.id} • {batch.quantity} • Store: {batch.retailer}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className={STATUS_COLORS[batch.status]}>{batch.status}</Badge>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        title="Click to view & download QR code"
                        className="p-1.5 bg-white border rounded-md hover:shadow-sm transition-shadow"
                      >
                        <QRCodeSVG
                          value={`${window.location.origin}/trace/${batch.id}`}
                          size={44}
                          level="M"
                        />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>{batch.name} — QR Code</DialogTitle>
                      </DialogHeader>
                      <QRGenerator batchId={batch.id} productName={batch.name} />
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" variant="outline" asChild className="gap-1.5">
                    <Link to={`/trace/${batch.id}`}>
                      View Trace <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
            {availableForSale.length === 0 && (
              <p className="text-muted-foreground text-center py-6">
                No products available for sale yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RetailerDashboard;
