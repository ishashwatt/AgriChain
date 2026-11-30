import { Link, useParams } from "react-router-dom";
import { Leaf, MapPin, Calendar, Truck, Store, ArrowDown, CheckCircle2, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar.jsx";
import { QRGenerator } from "@/components/ui/QrGenerator/QrGenerator.jsx";
import { STATUS_COLORS, useAgriChain } from "@/data/agrichainStore.js";

function getStageIcon(stage) {
  switch (stage) {
    case "distributor":
      return <Truck className="h-5 w-5" />;
    case "retailer":
      return <Store className="h-5 w-5" />;
    default:
      return <Leaf className="h-5 w-5" />;
  }
}

const Traceability = () => {
  const { batchId } = useParams();
  const { batches } = useAgriChain();

  const product = batches.find(
    (b) => b.id.toUpperCase() === (batchId || "").trim().toUpperCase()
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center max-w-md space-y-4">
          <h1 className="text-2xl font-bold text-foreground">Batch Not Found</h1>
          <p className="text-muted-foreground">
            No produce batch was found for ID <strong>{batchId}</strong>.
          </p>
          <Button asChild className="gap-2">
            <Link to="/scan">
              <ArrowLeft className="h-4 w-4" />
              Back to Scan &amp; Search
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const events = product.history || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-gradient-hero text-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Your Product&apos;s Journey</h1>
          <p className="text-white/90">Live supply chain record from farm to table</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Product Details Card */}
        <Card className="mb-8 shadow-soft">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{product.name}</h2>
                <p className="text-muted-foreground">Batch ID: {product.id}</p>
              </div>
              <Badge className={STATUS_COLORS[product.status] || ""}>
                {product.status}
              </Badge>
            </div>

            {product.photo ? (
              <img
                src={product.photo}
                alt={product.name}
                className="w-full h-52 object-cover rounded-lg mb-4 border"
              />
            ) : (
              <div className="w-full h-40 bg-gradient-to-br from-nature/20 to-primary/20 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <Leaf className="h-10 w-10 text-primary mx-auto mb-1" />
                  <p className="text-sm text-muted-foreground">{product.name}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Quantity:</span>
                <p className="font-semibold">{product.quantity}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Harvest Date:</span>
                <p className="font-semibold">{product.harvestDate}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Farm:</span>
                <p className="font-semibold">{product.farmer}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Origin Location:</span>
                <p className="font-semibold">{product.farmLocation}</p>
              </div>
              {product.distributor && (
                <div>
                  <span className="text-muted-foreground">Distributor:</span>
                  <p className="font-semibold">{product.distributor}</p>
                </div>
              )}
              {product.retailer && (
                <div>
                  <span className="text-muted-foreground">Retailer:</span>
                  <p className="font-semibold">{product.retailer}</p>
                </div>
              )}
            </div>

            {product.notes && (
              <p className="text-sm text-muted-foreground mt-4 pt-4 border-t">
                {product.notes}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Journey Timeline */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Supply Chain Journey</h3>

          {events.map((event, index) => (
            <div key={event.id} className="relative">
              <Card className="shadow-soft">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                      {getStageIcon(event.stage)}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">{event.title}</h4>
                        <Badge variant="default" className="text-xs">
                          Completed
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            {event.date} at {event.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {index < events.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="h-5 w-5 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Batch QR Code */}
        <div className="mt-8">
          <QRGenerator batchId={product.id} productName={product.name} />
        </div>

        {/* Verified Summary */}
        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              End-to-End Traceability Active
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {events.length} verified stage{events.length === 1 ? "" : "s"} recorded for {product.id}.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="outline" asChild>
                <Link to="/scan">Scan Another Batch</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Traceability;
