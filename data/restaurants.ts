export interface Dish {
  name: string;
  rating: number;
  note: string;
}

export interface Restaurant {
  id: string;
  name: string;
  area: string;
  cuisine: string[];
  priceRange: '৳' | '৳৳' | '৳৳৳';
  hours: string;
  phone: string;
  mapLink: string;
  coverImage: string;
  criticScore: number;
  criticVerdict: string;
  vibeSummary: string;
  overview: string;
  review: string;
  pros: string[];
  cons: string[];
  bestTime: string;
  whoItsFor: string;
  photos: string[];
  menuRatings: {
    category: string;
    dishes: Dish[];
  }[];
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Sultan\'s Dine',
    area: 'Banani',
    cuisine: ['Bengali', 'Kebab'],
    priceRange: '৳৳',
    hours: '11 AM – 11 PM',
    phone: '+880 1712-345678',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&q=80',
    criticScore: 8.4,
    criticVerdict: 'Cozy spot with excellent kebabs',
    vibeSummary: 'Cozy kebabs, great chai, fair price.',
    overview: 'Sultan\'s Dine brings the warmth of old Dhaka to Banani with its intimate setting and focus on traditional kebabs. The space is small but welcoming, with attentive service and a menu that respects its roots.',
    review: 'Walking into Sultan\'s Dine feels like stepping into a friend\'s home. The lighting is soft, the seating comfortable, and the aroma of grilled meat fills the air. Their signature seekh kebabs are perfectly spiced, with a char that adds depth without overpowering. The chapli kebab deserves special mention—crispy edges, juicy center, and served with a tangy mint chutney that balances the richness.\n\nThe biryani is competent but not groundbreaking. Rice is well-cooked, but the meat could use more marination time. Where this place truly shines is in the smaller dishes: the boti kebab, the paratha, and especially the chai, which arrives in small clay cups and tastes like home.\n\nService is warm and efficient. During busy evenings, there might be a short wait, but the staff keeps you informed. Portions are generous, and the pricing is honest.',
    pros: [
      'Excellent seekh and chapli kebabs',
      'Warm, inviting atmosphere',
      'Fair pricing for quality',
      'Attentive service'
    ],
    cons: [
      'Biryani could be better marinated',
      'Limited seating during peak hours',
      'Parking can be challenging'
    ],
    bestTime: 'Weekday evenings (6–8 PM) for a calmer experience',
    whoItsFor: 'Kebab lovers, small groups, casual dates',
    photos: [
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Kebabs',
        dishes: [
          { name: 'Seekh Kebab', rating: 9.0, note: 'Perfectly charred, well-spiced' },
          { name: 'Chapli Kebab', rating: 8.8, note: 'Crispy and juicy' },
          { name: 'Boti Kebab', rating: 8.5, note: 'Tender and flavorful' }
        ]
      },
      {
        category: 'Biryani',
        dishes: [
          { name: 'Mutton Biryani', rating: 7.2, note: 'Needs more marination' },
          { name: 'Chicken Biryani', rating: 7.5, note: 'Decent, nothing special' }
        ]
      },
      {
        category: 'Drinks',
        dishes: [
          { name: 'Masala Chai', rating: 9.2, note: 'Warm and comforting' },
          { name: 'Fresh Lime Soda', rating: 8.0, note: 'Refreshing' }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'The Daily Grind',
    area: 'Dhanmondi',
    cuisine: ['Cafe', 'Western'],
    priceRange: '৳৳',
    hours: '8 AM – 10 PM',
    phone: '+880 1723-456789',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80',
    criticScore: 7.8,
    criticVerdict: 'Solid cafe with good coffee',
    vibeSummary: 'Bright space, reliable coffee, laptop-friendly.',
    overview: 'The Daily Grind is a modern cafe in the heart of Dhanmondi. Clean lines, plenty of natural light, and consistent coffee make it a reliable choice for remote workers and casual meetups.',
    review: 'The Daily Grind occupies a corner spot with large windows that flood the space with light. The interior is minimalist—wood tables, metal chairs, potted plants—creating a calm, focused atmosphere.\n\nCoffee here is better than average for Dhaka. The espresso is properly extracted, and their cappuccino strikes a nice balance between milk and coffee. The flat white is smooth, though occasionally the milk temperature varies. Cold brew is available and refreshing during hot afternoons.\n\nFood is standard cafe fare. The sandwiches are fresh, the pastries are fine but not memorable. The breakfast bowl is generous and healthy. Service is friendly but can be slow during morning rush.\n\nThis is a laptop-friendly spot with reliable wifi and plenty of power outlets. Background music is at a reasonable volume. It\'s not trying to be fancy—just a well-executed neighborhood cafe.',
    pros: [
      'Good coffee quality',
      'Bright, comfortable space',
      'Laptop-friendly with wifi',
      'Consistent quality'
    ],
    cons: [
      'Service can be slow during rush',
      'Pastries are average',
      'Can get crowded on weekends'
    ],
    bestTime: 'Mid-morning (10 AM–12 PM) or late afternoon',
    whoItsFor: 'Remote workers, students, coffee enthusiasts',
    photos: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Coffee',
        dishes: [
          { name: 'Cappuccino', rating: 8.2, note: 'Well-balanced' },
          { name: 'Flat White', rating: 7.8, note: 'Smooth but inconsistent' },
          { name: 'Cold Brew', rating: 8.0, note: 'Refreshing' }
        ]
      },
      {
        category: 'Food',
        dishes: [
          { name: 'Club Sandwich', rating: 7.5, note: 'Fresh ingredients' },
          { name: 'Breakfast Bowl', rating: 7.8, note: 'Generous and healthy' },
          { name: 'Croissant', rating: 6.5, note: 'Average' }
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Kacchi House',
    area: 'Gulshan',
    cuisine: ['Bengali', 'Biryani'],
    priceRange: '৳৳৳',
    hours: '12 PM – 10 PM',
    phone: '+880 1734-567890',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&q=80',
    criticScore: 9.1,
    criticVerdict: 'Outstanding traditional kacchi',
    vibeSummary: 'Premium kacchi, rich flavors, worth the price.',
    overview: 'Kacchi House has built its reputation on one thing: exceptional traditional kacchi biryani. The upscale setting matches the quality of the food, making it a special occasion destination.',
    review: 'Kacchi House treats biryani as an art form. The moment you open the handi, the aroma tells you this is something special. The rice is perfectly cooked—each grain separate, infused with saffron and ghee. The mutton is fall-apart tender, marinated for hours in yogurt and spices that penetrate deep.\n\nWhat sets this apart is the layering. The bottom layer has that coveted tahdig—crispy, caramelized rice that adds textural contrast. The meat is generous, and every bite delivers the complexity of properly aged spices. It\'s rich without being heavy, fragrant without being overpowering.\n\nThe accompanying raita is cooling and well-seasoned. The potato in the biryani is optional but recommended—it soaks up the flavors beautifully. Portions are large; one serving easily feeds two.\n\nThe space is elegant, with traditional touches that don\'t feel forced. Service is professional and knowledgeable. Yes, it\'s expensive, but the quality justifies the price. This is special-occasion biryani.',
    pros: [
      'Exceptional quality kacchi',
      'Tender, well-marinated meat',
      'Elegant atmosphere',
      'Professional service',
      'Perfect rice texture'
    ],
    cons: [
      'Premium pricing',
      'Can be heavy for some',
      'Reservations recommended'
    ],
    bestTime: 'Friday lunch for fresh batches',
    whoItsFor: 'Biryani enthusiasts, special occasions, business lunches',
    photos: [
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80',
      'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Kacchi',
        dishes: [
          { name: 'Mutton Kacchi', rating: 9.5, note: 'Outstanding, rich flavors' },
          { name: 'Beef Kacchi', rating: 9.0, note: 'Tender and aromatic' }
        ]
      },
      {
        category: 'Sides',
        dishes: [
          { name: 'Borhani', rating: 8.5, note: 'Traditional, well-spiced' },
          { name: 'Firni', rating: 8.8, note: 'Creamy and delicate' }
        ]
      }
    ]
  },
  {
    id: '4',
    name: 'Noodle Bar',
    area: 'Bashundhara',
    cuisine: ['Asian', 'Noodles'],
    priceRange: '৳৳',
    hours: '12 PM – 11 PM',
    phone: '+880 1745-678901',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&q=80',
    criticScore: 7.5,
    criticVerdict: 'Good noodles, casual vibe',
    vibeSummary: 'Quick noodles, decent flavors, affordable.',
    overview: 'Noodle Bar offers pan-Asian noodle dishes in a casual, modern setting. It\'s straightforward comfort food executed competently, perfect for a quick meal.',
    review: 'Noodle Bar doesn\'t try to be authentic—it\'s Dhaka\'s take on Asian noodles, and it knows its audience. The pad thai is sweeter than traditional versions but satisfying. The ramen broth lacks depth but is comforting. The stir-fried noodles are the safest bet—good wok heat, fresh vegetables, decent seasoning.\n\nPortion sizes are generous. The spice level is adjustable, though "spicy" here is mild by most standards. Toppings are fresh, and you can customize your bowl.\n\nThe space is bright and casual, with quick service. It\'s not a destination restaurant, but it delivers what it promises: a bowl of noodles that hits the spot without breaking the bank.',
    pros: [
      'Quick service',
      'Generous portions',
      'Affordable pricing',
      'Customizable dishes'
    ],
    cons: [
      'Lacks authentic depth',
      'Spice level is mild',
      'Basic atmosphere'
    ],
    bestTime: 'Lunch hours for freshest ingredients',
    whoItsFor: 'Casual diners, students, quick meals',
    photos: [
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
      'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&q=80',
      'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Noodles',
        dishes: [
          { name: 'Pad Thai', rating: 7.5, note: 'Sweet but satisfying' },
          { name: 'Stir-fried Noodles', rating: 7.8, note: 'Good wok heat' },
          { name: 'Ramen', rating: 6.8, note: 'Lacks depth' }
        ]
      },
      {
        category: 'Sides',
        dishes: [
          { name: 'Spring Rolls', rating: 7.0, note: 'Crispy' },
          { name: 'Dumplings', rating: 7.2, note: 'Decent filling' }
        ]
      }
    ]
  },
  {
    id: '5',
    name: 'Burger Republic',
    area: 'Uttara',
    cuisine: ['Burgers', 'Fast Food'],
    priceRange: '৳',
    hours: '11 AM – 12 AM',
    phone: '+880 1756-789012',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1200&q=80',
    criticScore: 8.0,
    criticVerdict: 'Solid burgers at great prices',
    vibeSummary: 'Juicy patties, fresh buns, unbeatable value.',
    overview: 'Burger Republic proves you don\'t need to spend a lot for a good burger. Fresh ingredients, proper technique, and fair pricing make this a neighborhood favorite.',
    review: 'Burger Republic gets the fundamentals right. The patties are hand-formed and cooked on a flat-top with a nice crust. They\'re juicy without being greasy, seasoned simply but effectively. The buns are soft and lightly toasted—nothing fancy, just right.\n\nThe classic cheeseburger is the move here. American cheese melts perfectly, pickles add tang, and the special sauce ties it together. Fries are crispy and well-salted. The chicken burger is also solid, with a properly fried breast that stays moist.\n\nThis isn\'t gourmet—it\'s honest fast food done well. The space is basic but clean. Service is quick. Prices are incredibly fair. For the cost, it\'s hard to beat.',
    pros: [
      'Great value for money',
      'Juicy, well-cooked patties',
      'Fresh ingredients',
      'Quick service'
    ],
    cons: [
      'Basic atmosphere',
      'Limited seating',
      'Menu is small'
    ],
    bestTime: 'Late evening for post-dinner cravings',
    whoItsFor: 'Students, families, budget-conscious diners',
    photos: [
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Burgers',
        dishes: [
          { name: 'Classic Cheeseburger', rating: 8.2, note: 'Simple and effective' },
          { name: 'Chicken Burger', rating: 7.8, note: 'Juicy and crispy' },
          { name: 'Double Patty', rating: 8.0, note: 'Satisfying' }
        ]
      },
      {
        category: 'Sides',
        dishes: [
          { name: 'Fries', rating: 7.5, note: 'Crispy and salted well' },
          { name: 'Onion Rings', rating: 7.2, note: 'Decent' }
        ]
      }
    ]
  },
  {
    id: '6',
    name: 'Sweet Moments',
    area: 'Mirpur',
    cuisine: ['Desserts', 'Cafe'],
    priceRange: '৳',
    hours: '2 PM – 11 PM',
    phone: '+880 1767-890123',
    mapLink: '#',
    coverImage: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=80',
    criticScore: 8.3,
    criticVerdict: 'Delightful desserts, cozy space',
    vibeSummary: 'Perfect sweets, warm ambiance, great for groups.',
    overview: 'Sweet Moments specializes in traditional Bengali sweets with a modern presentation. The cozy space and friendly service make it ideal for leisurely evenings.',
    review: 'Sweet Moments bridges traditional and modern. The mishti selection is excellent—fresh, not overly sweet, with good texture. The rosogolla is soft and syrupy, the sandesh delicate and properly balanced. They also offer fusion desserts like mishti doi cheesecake, which works surprisingly well.\n\nThe cafe section serves good tea and coffee. The space is warm and inviting, with comfortable seating and soft lighting. It\'s a popular spot for families and friend groups.\n\nService is attentive and patient, especially when helping customers choose from the extensive menu. Prices are very reasonable for the quality. The only downside is that it can get crowded on weekends, and some items sell out by evening.',
    pros: [
      'Excellent traditional sweets',
      'Creative fusion desserts',
      'Warm, inviting atmosphere',
      'Very reasonable prices',
      'Friendly service'
    ],
    cons: [
      'Crowded on weekends',
      'Popular items sell out',
      'Limited savory options'
    ],
    bestTime: 'Weekday evenings (4–6 PM) for best selection',
    whoItsFor: 'Families, sweet lovers, casual gatherings',
    photos: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
      'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&q=80'
    ],
    menuRatings: [
      {
        category: 'Mishti',
        dishes: [
          { name: 'Rosogolla', rating: 8.8, note: 'Soft and perfectly sweet' },
          { name: 'Sandesh', rating: 8.5, note: 'Delicate texture' },
          { name: 'Mishti Doi', rating: 8.2, note: 'Creamy and balanced' }
        ]
      },
      {
        category: 'Fusion',
        dishes: [
          { name: 'Mishti Doi Cheesecake', rating: 8.0, note: 'Creative and tasty' },
          { name: 'Chocolate Rosogolla', rating: 7.5, note: 'Interesting' }
        ]
      }
    ]
  }
];
