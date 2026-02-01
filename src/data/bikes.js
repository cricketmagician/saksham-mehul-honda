import { Settings, Zap, ShieldCheck } from 'lucide-react';

export const bikes = [
    {
        id: 1,
        name: "Activa Smart",
        price: "₹ 76,234",
        image: "/images/scooter_white_studio_1769979970465.png",
        type: "Scooter",
        description: "Technology that keeps you ahead of the game. The new Activa Smart comes with the revolutionary Honda Smart Key.",
        specs: {
            engine: "109.51 cc",
            power: "5.73 kW",
            torque: "8.84 Nm",
            mileage: "50 kmpl"
        },
        features: [
            { icon: Zap, label: "Smart Key" },
            { icon: Settings, label: "110cc" },
            { icon: ShieldCheck, label: "Silent Start" }
        ],
        pricing: {
            exShowroom: "₹ 76,234",
            rto: "₹ 6,500",
            insurance: "₹ 5,800",
            onRoad: "₹ 88,534"
        },
        colors: [
            { name: "Pearl Precious White", hex: "#FFFFFF" },
            { name: "Rebel Red Metallic", hex: "#CC0000" },
            { name: "Matte Axis Grey", hex: "#333333" }
        ]
    },
    {
        id: 2,
        name: "SP 125 Sports",
        price: "₹ 86,017",
        image: "/images/bike_red_sport_1769979985837.png",
        type: "Commuter",
        description: "Experience the thrill of the ride with the new SP 125 Sports edition. Designed for the bold.",
        specs: {
            engine: "123.94 cc",
            power: "8 kW",
            torque: "10.9 Nm",
            mileage: "65 kmpl"
        },
        features: [
            { icon: Zap, label: "eSP Tech" },
            { icon: Settings, label: "125cc" },
            { icon: ShieldCheck, label: "5 Gear" }
        ],
        pricing: {
            exShowroom: "₹ 86,017",
            rto: "₹ 7,200",
            insurance: "₹ 6,100",
            onRoad: "₹ 99,317"
        },
        colors: [
            { name: "Decent Blue Metallic", hex: "#0000FF" },
            { name: "Heavy Grey Metallic", hex: "#555555" },
            { name: "Sports Red", hex: "#FF0000" }
        ]
    },
    {
        id: 3,
        name: "H'ness CB350",
        price: "₹ 2,09,857",
        image: "/images/cruiser_black_studio_1769980002543.png",
        type: "BigWing",
        description: "Your majesty has arrived. The H'ness CB350 is a perfect blend of classic style and modern technology.",
        specs: {
            engine: "348.36 cc",
            power: "15.5 kW",
            torque: "30 Nm",
            mileage: "35 kmpl"
        },
        features: [
            { icon: Zap, label: "35Nm Torque" },
            { icon: Settings, label: "350cc" },
            { icon: ShieldCheck, label: "HSTC" }
        ],
        pricing: {
            exShowroom: "₹ 2,09,857",
            rto: "₹ 18,500",
            insurance: "₹ 12,000",
            onRoad: "₹ 2,40,357"
        },
        colors: [
            { name: "Precious Red Metallic", hex: "#8B0000" },
            { name: "Matte Marshal Green", hex: "#006400" },
            { name: "Pearl Night Star Black", hex: "#000000" }
        ]
    },
    {
        id: 4,
        name: "Shine 125",
        price: "₹ 79,800",
        image: "/images/shine_125.png",
        type: "Commuter",
        description: "The King of Commuters. Amazing mileage, comfort, and style combined.",
        specs: {
            engine: "123.94 cc",
            power: "7.9 kW",
            torque: "10.4 Nm",
            mileage: "65 kmpl"
        },
        features: [
            { icon: Zap, label: "eSP Tech" },
            { icon: Settings, label: "5-Speed" },
            { icon: ShieldCheck, label: "CBS" }
        ],
        pricing: {
            exShowroom: "₹ 79,800",
            rto: "₹ 7,000",
            insurance: "₹ 6,000",
            onRoad: "₹ 92,800"
        },
        colors: [
            { name: "Geny Grey Metallic", hex: "#808080" },
            { name: "Black", hex: "#000000" },
            { name: "Rebel Red Metallic", hex: "#CC0000" }
        ]
    },
    {
        id: 5,
        name: "Shine 100",
        price: "₹ 64,900",
        image: "/images/shine_100.png",
        type: "Commuter",
        description: "The all-new Shine 100. Reliability meets affordability.",
        specs: {
            engine: "98.98 cc",
            power: "5.43 kW",
            torque: "8.05 Nm",
            mileage: "70 kmpl"
        },
        features: [
            { icon: Zap, label: "PGM-FI" },
            { icon: Settings, label: "100cc" },
            { icon: ShieldCheck, label: "Side Stand Cutoff" }
        ],
        pricing: {
            exShowroom: "₹ 64,900",
            rto: "₹ 5,800",
            insurance: "₹ 5,500",
            onRoad: "₹ 76,200"
        },
        colors: [
            { name: "Black with Red", hex: "#1A1A1A" },
            { name: "Black with Blue", hex: "#000080" },
            { name: "Black with Gold", hex: "#B8860B" }
        ]
    }
];

export const offers = [
    {
        id: 1,
        title: "Zero Down Payment",
        description: "Drive home your favorite Honda today with 0 down payment.",
        validTill: "Limited Period"
    },
    {
        id: 2,
        title: "Student Special",
        description: "Get extra benefits and low ROI for students.",
        validTill: "For Students"
    },
    {
        id: 3,
        title: "Exchange Bonus",
        description: "Get up to ₹ 2000 off on exchange of old two-wheeler.",
        validTill: "T&C Apply"
    }
];
