import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Shield, QrCode, Users, Truck, Store, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar.jsx";
import farmHero from "@/assets/farm-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-black/35" />
        <img
          src={farmHero}
          alt="Modern farming landscape"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeIn">
            Farm-to-Fork Transparency
          </h1>
          <p className="text-xl mb-8 text-white/90 animate-fadeIn">
            Track agricultural produce from harvest to retail with an interconnected supply chain workflow
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fadeIn">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/farmer">Farmer Portal</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/distributor">Distributor Portal</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/retailer">Retailer Portal</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white bg-white text-foreground hover:bg-white/90" asChild>
              <Link to="/scan">Scan &amp; Trace</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Role Portals Section */}
      <section id="learn-more" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Connected Supply Chain Portals
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every action in one portal updates the shared supply chain in real time
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-soft hover:shadow-natural transition-all duration-300 flex flex-col">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">For Farmers</CardTitle>
                <CardDescription>Register and track your produce from harvest</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-6">
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Register new produce batches</li>
                  <li>• Generate &amp; download unique QR codes</li>
                  <li>• Track live pickup &amp; delivery status</li>
                </ul>
                <Button asChild className="w-full gap-2">
                  <Link to="/farmer">
                    Open Farmer Dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-natural transition-all duration-300 flex flex-col">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-earth/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-earth" />
                </div>
                <CardTitle className="text-2xl">For Distributors</CardTitle>
                <CardDescription>Accept pickups and transfer batches to retailers</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-6">
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Accept awaiting farm pickups</li>
                  <li>• Manage batches currently in transit</li>
                  <li>• Dispatch &amp; transfer to retailers</li>
                </ul>
                <Button asChild className="w-full gap-2">
                  <Link to="/distributor">
                    Open Distributor Dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-natural transition-all duration-300 flex flex-col">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-nature/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Store className="h-8 w-8 text-nature" />
                </div>
                <CardTitle className="text-2xl">For Retailers</CardTitle>
                <CardDescription>Receive deliveries and verify product origin</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-6">
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Accept incoming distributor deliveries</li>
                  <li>• Mark produce available for sale</li>
                  <li>• Share QR traceability with buyers</li>
                </ul>
                <Button asChild className="w-full gap-2">
                  <Link to="/retailer">
                    Open Retailer Dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consumer Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <QrCode className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-4">
              For Consumers
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Scan a QR code or enter a Batch ID to see a product&apos;s complete journey from farm to table
            </p>
            <Button size="lg" asChild className="mb-12 gap-2">
              <Link to="/scan">
                <QrCode className="h-5 w-5" />
                Scan or Search a Batch
              </Link>
            </Button>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Scan QR Code</h3>
                  <p className="text-muted-foreground text-sm">Use your camera or enter a Batch ID manually</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-earth rounded-full flex items-center justify-center text-earth-foreground font-bold text-sm shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">View Journey</h3>
                  <p className="text-muted-foreground text-sm">See every timestamped step from harvest to store</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-nature rounded-full flex items-center justify-center text-nature-foreground font-bold text-sm shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Trust &amp; Verify</h3>
                  <p className="text-muted-foreground text-sm">Verify farm origin, distributor, and retailer details</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How the Workflow Connects
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              End-to-end state synchronization across all supply chain participants
            </p>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <Card>
                <CardHeader>
                  <CardTitle>Connected State Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Batches move from Awaiting Pickup → In Transit → Transferred to Retailer → Available for Sale with every handoff recorded.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Live Traceability Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Each stage appends a timestamped event so consumers and partners see the exact live history of any batch.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="h-7 w-7 text-primary" />
            <span className="text-2xl font-bold">AgriChain</span>
          </div>
          <p className="text-background/60">
            AgriChain &mdash; Farm-to-Fork Supply Chain Traceability Platform
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
