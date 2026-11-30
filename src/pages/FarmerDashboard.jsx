import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Upload, Package, Calendar, Weight, MapPin, User, QrCode, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar.jsx";
import { QRGenerator } from "@/components/ui/QrGenerator/QrGenerator.jsx";
import { BATCH_STATUS, STATUS_COLORS, useAgriChain } from "@/data/agrichainStore.js";

function readFileAsDataUrl(file) {
  return new Promise((resolve) => {
    if (!file || file.size === 0) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

const FarmerDashboard = () => {
  const { batches, createBatch } = useAgriChain();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleNewBatch = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const photoFile = formData.get("photo");
    const photoUrl = await readFileAsDataUrl(photoFile);

    const newBatch = createBatch({
      name: formData.get("name"),
      quantity: formData.get("quantity"),
      harvestDate: formData.get("harvestDate"),
      farmLocation: formData.get("farmLocation"),
      farmer: formData.get("farmer") || "Green Valley Farm",
      notes: formData.get("notes") || "",
      photo: photoUrl,
    });

    toast({
      title: "Batch registered",
      description: `${newBatch.name} (${newBatch.id}) is now awaiting distributor pickup.`,
    });

    form.reset();
    setIsDialogOpen(false);
  };

  const awaitingCount = batches.filter((b) => b.status === BATCH_STATUS.AWAITING_PICKUP).length;
  const inTransitCount = batches.filter(
    (b) => b.status === BATCH_STATUS.IN_TRANSIT || b.status === BATCH_STATUS.TRANSFERRED_TO_RETAILER
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Farmer Dashboard</h1>
            <p className="text-muted-foreground">
              Register new produce batches — they immediately appear in the Distributor Dashboard
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Register New Batch
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Register New Produce Batch</DialogTitle>
                <DialogDescription>
                  Add a new batch of produce to the connected traceability system
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleNewBatch} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input id="name" name="name" placeholder="e.g., Organic Alphonso Mangoes" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="farmer">Farm / Farmer Name</Label>
                  <Input id="farmer" name="farmer" defaultValue="Green Valley Farm" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input id="quantity" name="quantity" placeholder="e.g., 100 kg" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="harvestDate">Harvest Date</Label>
                  <Input
                    id="harvestDate"
                    name="harvestDate"
                    type="date"
                    defaultValue={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="farmLocation">Farm Location</Label>
                  <Input id="farmLocation" name="farmLocation" placeholder="e.g., Ratnagiri, Maharashtra" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Product Notes</Label>
                  <Textarea id="notes" name="notes" placeholder="Additional details about the produce..." rows={3} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="photo">Product Photo (optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <Upload className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                    <Input id="photo" name="photo" type="file" accept="image/*" />
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  Register Batch
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{batches.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Awaiting Pickup</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{awaitingCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Transit / Delivered</CardTitle>
              <Weight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inTransitCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Batches List */}
        <Card>
          <CardHeader>
            <CardTitle>Registered Produce Batches</CardTitle>
            <CardDescription>
              Expand any batch to view details, download its QR code, or inspect its live traceability
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="space-y-2">
              {batches.map((batch) => (
                <AccordionItem key={batch.id} value={batch.id} className="border border-border rounded-lg">
                  <AccordionTrigger className="px-4 hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4 gap-2">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                          <Package className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold">{batch.name}</h3>
                          <p className="text-muted-foreground text-sm">
                            {batch.id} • {batch.quantity} • {batch.farmer}
                          </p>
                        </div>
                      </div>
                      <Badge className={STATUS_COLORS[batch.status] || ""}>
                        {batch.status}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                      <div>
                        <QRGenerator batchId={batch.id} productName={batch.name} />
                      </div>

                      <div className="space-y-4">
                        {batch.photo && (
                          <img
                            src={batch.photo}
                            alt={batch.name}
                            className="w-full h-40 object-cover rounded-lg border"
                          />
                        )}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>Farmer: <strong>{batch.farmer}</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>Harvest Date: <strong>{batch.harvestDate}</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>Location: <strong>{batch.farmLocation}</strong></span>
                          </div>
                          {batch.distributor && (
                            <div className="flex items-center gap-2">
                              <QrCode className="h-4 w-4 text-muted-foreground" />
                              <span>Distributor: <strong>{batch.distributor}</strong></span>
                            </div>
                          )}
                          {batch.retailer && (
                            <div className="flex items-center gap-2">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <span>Retailer: <strong>{batch.retailer}</strong></span>
                            </div>
                          )}
                        </div>

                        {batch.notes && (
                          <p className="text-sm text-muted-foreground bg-muted/40 p-3 rounded-lg">
                            {batch.notes}
                          </p>
                        )}

                        <Button variant="outline" size="sm" asChild className="gap-2">
                          <Link to={`/trace/${batch.id}`}>
                            View Live Traceability <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FarmerDashboard;
