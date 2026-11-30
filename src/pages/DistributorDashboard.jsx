import { useState } from "react";
import { Link } from "react-router-dom";
import { Truck, Package, CheckCircle, Send, ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar.jsx";
import { BATCH_STATUS, STATUS_COLORS, useAgriChain } from "@/data/agrichainStore.js";

const DistributorDashboard = () => {
  const { batches, pickupBatch, transferToRetailer } = useAgriChain();
  const [distributorName, setDistributorName] = useState("FreshProduce Distributors");
  const [retailerTargets, setRetailerTargets] = useState({});

  const awaitingPickup = batches.filter((b) => b.status === BATCH_STATUS.AWAITING_PICKUP);
  const inTransit = batches.filter((b) => b.status === BATCH_STATUS.IN_TRANSIT);
  const completedTransfers = batches.filter(
    (b) => b.status === BATCH_STATUS.TRANSFERRED_TO_RETAILER || b.status === BATCH_STATUS.AVAILABLE_FOR_SALE
  );

  const handlePickup = (batch) => {
    pickupBatch(batch.id, {
      distributor: distributorName,
      location: batch.farmLocation,
    });
    toast({
      title: "Pickup accepted",
      description: `${batch.name} (${batch.id}) is now In Transit.`,
    });
  };

  const handleTransfer = (batch) => {
    const targetRetailer = retailerTargets[batch.id] || "Fresh Market Store";
    transferToRetailer(batch.id, {
      retailer: targetRetailer,
      location: `${targetRetailer}, Downtown`,
    });
    toast({
      title: "Transferred to retailer",
      description: `${batch.name} (${batch.id}) sent to ${targetRetailer}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-4 justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Distributor Dashboard</h1>
            <p className="text-muted-foreground">
              Accept farmer batches for pickup and transfer them to retailers
            </p>
          </div>
          <div className="w-full sm:w-72 space-y-1">
            <Label htmlFor="distributor-name" className="text-xs text-muted-foreground">
              Active Distributor Name
            </Label>
            <Input
              id="distributor-name"
              value={distributorName}
              onChange={(e) => setDistributorName(e.target.value)}
              placeholder="Enter distributor name"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Awaiting Pickup</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{awaitingPickup.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Transit</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inTransit.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transferred to Retailers</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedTransfers.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Available for Pickup */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Available for Pickup</CardTitle>
            <CardDescription>
              Batches registered by farmers waiting for a distributor to accept
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {awaitingPickup.map((batch) => (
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
                    <p className="text-sm text-muted-foreground">
                      {batch.id} • {batch.quantity} • Farmer: {batch.farmer}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3.5 w-3.5" /> {batch.farmLocation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={STATUS_COLORS[batch.status]}>{batch.status}</Badge>
                  <Button size="sm" onClick={() => handlePickup(batch)} className="gap-2">
                    <Truck className="h-4 w-4" />
                    Accept &amp; Pick Up
                  </Button>
                </div>
              </div>
            ))}
            {awaitingPickup.length === 0 && (
              <p className="text-muted-foreground text-center py-6">
                No batches awaiting pickup. Register a new batch in the Farmer Dashboard.
              </p>
            )}
          </CardContent>
        </Card>

        {/* In Transit */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>In Transit</CardTitle>
            <CardDescription>
              Assign a destination retailer and dispatch the batch
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {inTransit.map((batch) => (
              <div
                key={batch.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 bg-secondary/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-earth/10 rounded-lg flex items-center justify-center shrink-0">
                    <Truck className="h-6 w-6 text-earth" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{batch.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {batch.id} • {batch.quantity} • Carrier: {batch.distributor}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Input
                    className="w-48 bg-background"
                    placeholder="Retailer name"
                    value={retailerTargets[batch.id] ?? "Fresh Market Store"}
                    onChange={(e) =>
                      setRetailerTargets({ ...retailerTargets, [batch.id]: e.target.value })
                    }
                  />
                  <Button size="sm" onClick={() => handleTransfer(batch)} className="gap-2">
                    <Send className="h-4 w-4" />
                    Transfer to Retailer
                  </Button>
                </div>
              </div>
            ))}
            {inTransit.length === 0 && (
              <p className="text-muted-foreground text-center py-6">
                No batches currently in transit.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Completed Transfers */}
        <Card>
          <CardHeader>
            <CardTitle>Transferred History</CardTitle>
            <CardDescription>
              Batches handed over to retailers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {completedTransfers.map((batch) => (
              <div
                key={batch.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 bg-secondary/30 rounded-lg"
              >
                <div>
                  <h3 className="font-semibold">{batch.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {batch.id} • {batch.quantity} • To: {batch.retailer || "Fresh Market Store"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={STATUS_COLORS[batch.status]}>{batch.status}</Badge>
                  <Button size="sm" variant="outline" asChild className="gap-1.5">
                    <Link to={`/trace/${batch.id}`}>
                      View Trace <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DistributorDashboard;
