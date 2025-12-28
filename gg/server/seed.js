require('dotenv').config();
const mongoose = require('mongoose');
const Destination = require('./models/Destination');
const Testimonial = require('./models/Testimonial');

// Destinations data
const destinations = [
    {
        name: "Cox's Bazar",
        district: "Cox's Bazar District",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200",
        rating: 4.8,
        duration: "2-3 days",
        category: "Beach & Coast",
        description: "The longest natural sea beach in the world, stretching over 120km with pristine golden sands.",
        tips: ["Best time to visit: Nov-Feb", "Try local seafood", "Visit Himchari waterfall"],
        accommodations: [
            {
                name: "Sea Pearl Beach Resort",
                type: "Luxury Resort",
                image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=1200",
                rating: 4.9,
                priceRange: "BDT 12,000 - 45,000/night",
                description: "5-star luxury resort with private beach access and spa.",
                features: ["Private Beach", "Spa", "Pool", "Gym", "Free Breakfast", "Wi-Fi"],
                contact: { phone: "09617-666999", email: "res@seapearlbd.com", website: "seapearlbd.com", address: "Inani Beach, Cox's Bazar" }
            },
            {
                name: "Ocean Paradise",
                type: "Hotel",
                image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1200",
                rating: 4.7,
                priceRange: "BDT 6,000 - 15,000/night",
                description: "Luxurious hotel offering ocean views and premium amenities.",
                features: ["Ocean View", "Pool", "Restaurant", "Conference Room", "Gym"],
                contact: { phone: "09619-675675", email: "reservation@oceanparadisehotel.com", website: "oceanparadisehotel.com", address: "Kolatoli, Cox's Bazar" }
            }
        ]
    },
    {
        name: "Bandarban",
        district: "Chittagong Hill Districts",
        image: "https://images.unsplash.com/photo-1589136777351-94328b9f7cb1?auto=format&fit=crop&w=1200",
        rating: 4.9,
        duration: "3-4 days",
        category: "Hills & Mountains",
        description: "A paradise for nature lovers with majestic mountains, waterfalls, and indigenous tribal culture.",
        tips: ["Hire a local guide", "Carry trekking shoes", "Respect local culture"],
        accommodations: []
    }
];

// Testimonials data
const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Travel Blogger",
        rating: 5,
        text: "Globetrotter made my trip to Cox's Bazar absolutely unforgettable. The detailed guides and local insights were invaluable. I discovered hidden beaches I never would have found on my own!",
        avatar: "SJ"
    },
    {
        name: "Ahmed Rahman",
        role: "Adventure Enthusiast",
        rating: 5,
        text: "The hill tracts expedition was incredible! The maps and travel tips helped me plan a perfect trek through Bandarban. The local guide recommendations were spot-on.",
        avatar: "AR"
    },
    {
        name: "Emily Chen",
        role: "Photographer",
        rating: 5,
        text: "As a photographer, I needed the best locations and timing. This platform provided exactly that. The photo gallery inspired my journey and I captured stunning moments.",
        avatar: "EC"
    },
    {
        name: "Kamal Hossain",
        role: "Family Traveler",
        rating: 5,
        text: "Perfect for family trips! The safety information and accommodation suggestions made traveling with kids stress-free. Rangamati was a peaceful family getaway.",
        avatar: "KH"
    },
    {
        name: "Lisa Anderson",
        role: "Solo Traveler",
        rating: 5,
        text: "Traveling solo can be daunting, but Globetrotter gave me the confidence to explore. The detailed destination guides and community reviews were incredibly helpful.",
        avatar: "LA"
    },
    {
        name: "Ravi Patel",
        role: "Cultural Explorer",
        rating: 5,
        text: "The cultural insights and indigenous community information enriched my experience. I learned so much about the hill tribes and their traditions. Truly authentic!",
        avatar: "RP"
    },
    {
        name: "Mark Thompson",
        role: "Nature Lover",
        rating: 5,
        text: "The hiking trails in Bandarban recommended here were absolutely breathtaking. The detailed trail maps and local guide contacts made our adventure safe and memorable.",
        avatar: "MT"
    },
    {
        name: "Fatima Begum",
        role: "Weekend Traveler",
        rating: 5,
        text: "We planned a quick weekend getaway to Saint Martin's Island using Globetrotter. Everything from ship tickets to resort booking was seamless. Highly recommended!",
        avatar: "FB"
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');

        // Clear existing data
        await Destination.deleteMany({});
        await Testimonial.deleteMany({});
        console.log('Existing data cleared');

        // Insert destinations
        await Destination.insertMany(destinations);
        console.log('Destinations seeded');

        // Insert testimonials
        await Testimonial.insertMany(testimonials);
        console.log('Testimonials seeded');

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
