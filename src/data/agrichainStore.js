import { useEffect, useState } from "react";

const STORAGE_KEY = "agrichain_batches_v1";
const SYNC_EVENT = "agrichain:batches-updated";

export const BATCH_STATUS = {
  AWAITING_PICKUP: "Awaiting Pickup",
  IN_TRANSIT: "In Transit",
  TRANSFERRED_TO_RETAILER: "Transferred to Retailer",
  AVAILABLE_FOR_SALE: "Available for Sale",
};

export const STATUS_COLORS = {
  [BATCH_STATUS.AWAITING_PICKUP]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [BATCH_STATUS.IN_TRANSIT]: "bg-blue-100 text-blue-800 border-blue-200",
  [BATCH_STATUS.TRANSFERRED_TO_RETAILER]: "bg-purple-100 text-purple-800 border-purple-200",
  [BATCH_STATUS.AVAILABLE_FOR_SALE]: "bg-green-100 text-green-800 border-green-200",
};

function formatNow() {
  const now = new Date();
  return {
    date: now.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    time: now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }),
  };
}

export const INITIAL_BATCHES = [
  {
    id: "BATCH001",
    name: "Organic Alphonso Mangoes",
    quantity: "100 kg",
    harvestDate: "2025-05-10",
    status: BATCH_STATUS.AWAITING_PICKUP,
    farmer: "Green Valley Farm",
    farmLocation: "Ratnagiri, Maharashtra",
    notes: "Premium quality mangoes, organically grown without pesticides.",
    distributor: "",
    retailer: "",
    history: [
      {
        id: "evt-1",
        stage: "farmer",
        title: "Harvested & Registered",
        description: "Fresh Organic Alphonso Mangoes registered by Green Valley Farm.",
        date: "May 10, 2025",
        time: "7:30 AM",
        location: "Ratnagiri, Maharashtra",
      },
    ],
  },
  {
    id: "BATCH002",
    name: "Vine-Ripened Tomatoes",
    quantity: "60 kg",
    harvestDate: "2025-05-11",
    status: BATCH_STATUS.IN_TRANSIT,
    farmer: "Green Valley Farm",
    farmLocation: "Nashik, Maharashtra",
    notes: "Vine-ripened tomatoes packed in ventilated crates.",
    distributor: "FreshProduce Distributors",
    pickupDate: "2025-05-12",
    retailer: "",
    history: [
      {
        id: "evt-1",
        stage: "farmer",
        title: "Harvested & Registered",
        description: "60 kg of Vine-Ripened Tomatoes harvested at Green Valley Farm.",
        date: "May 11, 2025",
        time: "6:15 AM",
        location: "Nashik, Maharashtra",
      },
      {
        id: "evt-2",
        stage: "distributor",
        title: "Picked Up by Distributor",
        description: "Collected by FreshProduce Distributors for cold-chain transport.",
        date: "May 12, 2025",
        time: "10:00 AM",
        location: "Nashik Highway Hub",
      },
    ],
  },
  {
    id: "BATCH003",
    name: "Organic Bell Peppers",
    quantity: "30 kg",
    harvestDate: "2025-05-09",
    status: BATCH_STATUS.TRANSFERRED_TO_RETAILER,
    farmer: "Mountain View Farm",
    farmLocation: "Pune, Maharashtra",
    notes: "Crisp red and yellow bell peppers.",
    distributor: "Swift Distribution Co.",
    pickupDate: "2025-05-10",
    transferDate: "2025-05-11",
    retailer: "Fresh Market Store",
    history: [
      {
        id: "evt-1",
        stage: "farmer",
        title: "Harvested & Registered",
        description: "30 kg of Organic Bell Peppers harvested at Mountain View Farm.",
        date: "May 9, 2025",
        time: "6:45 AM",
        location: "Pune, Maharashtra",
      },
      {
        id: "evt-2",
        stage: "distributor",
        title: "Picked Up by Distributor",
        description: "Collected by Swift Distribution Co. for transport.",
        date: "May 10, 2025",
        time: "9:30 AM",
        location: "Pune, Maharashtra",
      },
      {
        id: "evt-3",
        stage: "distributor",
        title: "Transferred to Retailer",
        description: "Delivered to Fresh Market Store; awaiting retailer confirmation.",
        date: "May 11, 2025",
        time: "4:15 PM",
        location: "Fresh Market Store, Downtown",
      },
    ],
  },
  {
    id: "BATCH004",
    name: "Fresh Farm Carrots",
    quantity: "40 kg",
    harvestDate: "2025-05-10",
    status: BATCH_STATUS.TRANSFERRED_TO_RETAILER,
    farmer: "Valley Organic Farm",
    farmLocation: "Ooty, Tamil Nadu",
    notes: "Washed and graded organic carrots.",
    distributor: "Quick Logistics",
    pickupDate: "2025-05-11",
    transferDate: "2025-05-12",
    retailer: "Fresh Market Store",
    history: [
      {
        id: "evt-1",
        stage: "farmer",
        title: "Harvested & Registered",
        description: "40 kg of Fresh Farm Carrots harvested at Valley Organic Farm.",
        date: "May 10, 2025",
        time: "5:50 AM",
        location: "Ooty, Tamil Nadu",
      },
      {
        id: "evt-2",
        stage: "distributor",
        title: "Picked Up by Distributor",
        description: "Picked up by Quick Logistics refrigerated van.",
        date: "May 11, 2025",
        time: "8:20 AM",
        location: "Ooty, Tamil Nadu",
      },
      {
        id: "evt-3",
        stage: "distributor",
        title: "Transferred to Retailer",
        description: "Handed over to Fresh Market Store receiving bay.",
        date: "May 12, 2025",
        time: "1:10 PM",
        location: "Fresh Market Store, Downtown",
      },
    ],
  },
  {
    id: "BATCH005",
    name: "Organic Crisp Lettuce",
    quantity: "15 kg",
    harvestDate: "2025-05-08",
    status: BATCH_STATUS.AVAILABLE_FOR_SALE,
    farmer: "Green Leaf Farm",
    farmLocation: "Bengaluru, Karnataka",
    notes: "Hydroponically grown crisp lettuce.",
    distributor: "Swift Distribution Co.",
    pickupDate: "2025-05-08",
    transferDate: "2025-05-09",
    receivedDate: "2025-05-09",
    retailer: "Fresh Market Store",
    history: [
      {
        id: "evt-1",
        stage: "farmer",
        title: "Harvested & Registered",
        description: "Fresh Organic Crisp Lettuce harvested at Green Leaf Farm.",
        date: "May 8, 2025",
        time: "6:00 AM",
        location: "Bengaluru, Karnataka",
      },
      {
        id: "evt-2",
        stage: "distributor",
        title: "Picked Up by Distributor",
        description: "Collected by Swift Distribution Co. for transport.",
        date: "May 8, 2025",
        time: "2:30 PM",
        location: "Bengaluru, Karnataka",
      },
      {
        id: "evt-3",
        stage: "distributor",
        title: "Transferred to Retailer",
        description: "Dispatched to Fresh Market Store.",
        date: "May 9, 2025",
        time: "7:45 AM",
        location: "Fresh Market Store, Downtown",
      },
      {
        id: "evt-4",
        stage: "retailer",
        title: "Arrived at Retailer",
        description: "Verified and stocked at Fresh Market Store for consumers.",
        date: "May 9, 2025",
        time: "8:15 AM",
        location: "Fresh Market Store, Downtown",
      },
    ],
  },
];

export function loadBatches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BATCHES));
      return INITIAL_BATCHES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_BATCHES;
  } catch {
    return INITIAL_BATCHES;
  }
}

function saveBatches(batches) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(batches));
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function getBatchById(batchId) {
  if (!batchId) return null;
  const target = batchId.trim().toUpperCase();
  return loadBatches().find((b) => b.id.toUpperCase() === target) || null;
}

export function createBatch({
  name,
  quantity,
  harvestDate,
  farmLocation,
  farmer = "Green Valley Farm",
  notes = "",
  photo = "",
}) {
  const batches = loadBatches();
  const nextNumber =
    batches.reduce((max, b) => {
      const num = parseInt(b.id.replace(/\D/g, ""), 10);
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 0) + 1;

  const id = `BATCH${String(nextNumber).padStart(3, "0")}`;
  const { date, time } = formatNow();

  const newBatch = {
    id,
    name: name.trim(),
    quantity: quantity.trim(),
    harvestDate,
    status: BATCH_STATUS.AWAITING_PICKUP,
    farmer: farmer.trim() || "Green Valley Farm",
    farmLocation: farmLocation.trim(),
    notes: notes.trim(),
    photo,
    distributor: "",
    retailer: "",
    history: [
      {
        id: `evt-${Date.now()}`,
        stage: "farmer",
        title: "Harvested & Registered",
        description: `${name.trim()} (${quantity.trim()}) registered by ${farmer.trim() || "Green Valley Farm"}.`,
        date,
        time,
        location: farmLocation.trim(),
      },
    ],
  };

  saveBatches([newBatch, ...batches]);
  return newBatch;
}

export function pickupBatch(batchId, { distributor = "FreshProduce Distributors", location = "Regional Transit Hub" } = {}) {
  const batches = loadBatches();
  const { date, time } = formatNow();
  const todayIso = new Date().toISOString().split("T")[0];

  const updated = batches.map((batch) => {
    if (batch.id !== batchId) return batch;
    return {
      ...batch,
      status: BATCH_STATUS.IN_TRANSIT,
      distributor: distributor.trim() || "FreshProduce Distributors",
      pickupDate: todayIso,
      history: [
        ...(batch.history || []),
        {
          id: `evt-${Date.now()}`,
          stage: "distributor",
          title: "Picked Up by Distributor",
          description: `Accepted and picked up by ${distributor.trim() || "FreshProduce Distributors"}.`,
          date,
          time,
          location: location.trim() || batch.farmLocation,
        },
      ],
    };
  });

  saveBatches(updated);
}

export function transferToRetailer(batchId, { retailer = "Fresh Market Store", location = "Fresh Market Store, Downtown" } = {}) {
  const batches = loadBatches();
  const { date, time } = formatNow();
  const todayIso = new Date().toISOString().split("T")[0];

  const updated = batches.map((batch) => {
    if (batch.id !== batchId) return batch;
    return {
      ...batch,
      status: BATCH_STATUS.TRANSFERRED_TO_RETAILER,
      retailer: retailer.trim() || "Fresh Market Store",
      transferDate: todayIso,
      history: [
        ...(batch.history || []),
        {
          id: `evt-${Date.now()}`,
          stage: "distributor",
          title: "Transferred to Retailer",
          description: `Delivered by ${batch.distributor || "Distributor"} to ${retailer.trim() || "Fresh Market Store"}.`,
          date,
          time,
          location: location.trim() || "Retailer Receiving Bay",
        },
      ],
    };
  });

  saveBatches(updated);
}

export function receiveBatch(batchId, { retailer, location = "Fresh Market Store, Downtown" } = {}) {
  const batches = loadBatches();
  const { date, time } = formatNow();
  const todayIso = new Date().toISOString().split("T")[0];

  const updated = batches.map((batch) => {
    if (batch.id !== batchId) return batch;
    const storeName = (retailer || batch.retailer || "Fresh Market Store").trim();
    return {
      ...batch,
      status: BATCH_STATUS.AVAILABLE_FOR_SALE,
      retailer: storeName,
      receivedDate: todayIso,
      history: [
        ...(batch.history || []),
        {
          id: `evt-${Date.now()}`,
          stage: "retailer",
          title: "Arrived at Retailer",
          description: `Accepted and verified by ${storeName}. Now available for consumers.`,
          date,
          time,
          location: location.trim() || storeName,
        },
      ],
    };
  });

  saveBatches(updated);
}

export function resetDemoData() {
  saveBatches(INITIAL_BATCHES);
}

export function useAgriChain() {
  const [batches, setBatches] = useState(() => loadBatches());

  useEffect(() => {
    const sync = () => setBatches(loadBatches());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return {
    batches,
    createBatch,
    pickupBatch,
    transferToRetailer,
    receiveBatch,
    resetDemoData,
  };
}
