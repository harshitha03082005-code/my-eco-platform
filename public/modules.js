// ========================================
// ECHO HIVE - Complete Learning Modules with Lessons
// 7 Comprehensive Topics with Full Content & Activities
// ========================================

const QUIZ_MODULES = [
  {
    id: 'waste',
    name: '♻️ Waste Management',
    icon: '♻️',
    description: 'Learn waste segregation and circular economy',
    image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=400',
    topic: 'Waste Management & Circular Economy',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'Which is BIODEGRADABLE?', image: 'https://images.unsplash.com/photo-1490503211419-8a8cca0b29c5?w=300', options: ['Plastic', 'Banana peel', 'Glass', 'Metal'], correct: 1, difficulty: 'Easy', explanation: 'Banana peel decomposes naturally.' },
      { id: 2, text: 'What % of waste can be recycled?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['25%', '50%', '75%', '90%'], correct: 2, difficulty: 'Medium', explanation: '75% of waste can be recycled.' },
      { id: 3, text: 'Plastic decomposition time?', image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=300', options: ['5 years', '25 years', '50-200 years', '100 days'], correct: 2, difficulty: 'Hard', explanation: 'Plastics take 50-200 years to decompose.' },
      { id: 4, text: 'What is circular economy?', image: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=300', options: ['Round shops', 'Recycle repeatedly', 'Town centers', 'Transport'], correct: 1, difficulty: 'Medium', explanation: 'Circular: reuse, repair, recycle products.' },
      { id: 5, text: 'Green bin for?', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300', options: ['Blue', 'Green', 'Red', 'Yellow'], correct: 1, difficulty: 'Easy', explanation: 'Green = biodegradable kitchen waste.' },
      { id: 6, text: 'What is composting?', image: 'https://images.unsplash.com/photo-1532996122724-8f3c2cd83c5d?w=300', options: ['Burn', 'Natural decomposition', 'Bury', 'Sell'], correct: 1, difficulty: 'Easy', explanation: 'Composting = organic waste to soil.' }
    ]
  },
  {
    id: 'water',
    name: '💧 Water Conservation',
    icon: '💧',
    description: 'Learn water conservation and rainwater harvesting',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    topic: 'Water Conservation & Management',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'Dripping tap wastes how much daily?', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300', options: ['2 L', '10 L', '20-30 L', '50+ L'], correct: 2, difficulty: 'Easy', explanation: '20-30 liters per day from dripping tap.' },
      { id: 2, text: 'Rainwater harvesting is?', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300', options: ['Bucket collection', 'Storage system', 'Both', 'Neither'], correct: 2, difficulty: 'Medium', explanation: 'Includes collection and storage systems.' },
      { id: 3, text: 'Fix leaks save how much?', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300', options: ['5-10%', '10-20%', '20-30%', '50%+'], correct: 2, difficulty: 'Hard', explanation: 'Fixing leaks saves 20-30% household water.' },
      { id: 4, text: 'Fresh water fraction of Earth?', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300', options: ['1/2', '1/3', '1/4', '1/10'], correct: 3, difficulty: 'Medium', explanation: 'Only 2.5% of Earth\'s water is fresh.' },
      { id: 5, text: 'Annual water per person?', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300', options: ['100 L', '1,000 L', '10,000 L', '50,000+ L'], correct: 3, difficulty: 'Hard', explanation: 'Average use: 50,000-100,000 liters/year.' },
      { id: 6, text: 'Rainwater harvesting collects?', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300', options: ['Roof water', 'All rainfall', 'Underground', 'Surface'], correct: 0, difficulty: 'Easy', explanation: 'Primarily collects roof and surface runoff.' }
    ]
  },
  {
    id: 'plantation',
    name: '🌱 Tree Plantation',
    icon: '🌱',
    description: 'Learn tree planting and carbon sequestration',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    topic: 'Tree Plantation & Carbon Footprint',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'One mature tree absorbs CO2 yearly?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['5 kg', '15 kg', '25 kg', '50 kg'], correct: 2, difficulty: 'Medium', explanation: 'Mature tree absorbs 20-25 kg CO2/year.' },
      { id: 2, text: 'Native tree species are?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['Any green', 'Local region', 'Imported', 'Fruit only'], correct: 1, difficulty: 'Easy', explanation: 'Native = naturally adapted to climate.' },
      { id: 3, text: 'Tree environmental benefit time?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['1 year', '3-5 years', '10 years', '20+ years'], correct: 1, difficulty: 'Hard', explanation: 'Trees need 3-5 years for major benefits.' },
      { id: 4, text: 'Best planting season in India?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['Summer', 'Monsoon (Jun-Sept)', 'Winter', 'Spring'], correct: 1, difficulty: 'Medium', explanation: 'Monsoon provides natural irrigation.' },
      { id: 5, text: 'Which tree gives most shade?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['Palm', 'Neem', 'Banyan', 'Coconut'], correct: 2, difficulty: 'Easy', explanation: 'Banyan trees = massive, excellent shade.' },
      { id: 6, text: 'Young trees watering frequency?', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', options: ['Weekly', 'Twice/week', 'Daily in heat', 'Monthly'], correct: 2, difficulty: 'Medium', explanation: 'Daily watering in hot season needed.' }
    ]
  },
  {
    id: 'carbon',
    name: '🚗 Carbon Footprint',
    icon: '🚗',
    description: 'Reduce personal carbon emissions',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400',
    topic: 'Carbon Footprint Reduction',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'Car CO2 emissions per km?', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['50 g', '100 g', '200+ g', '500 g'], correct: 2, difficulty: 'Medium', explanation: 'Cars emit 200-250 g CO2 per km.' },
      { id: 2, text: 'Most eco-friendly transport?', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['Car', 'Bus', 'Cycle', 'Train'], correct: 2, difficulty: 'Easy', explanation: 'Cycling = zero emissions, healthy.' },
      { id: 3, text: 'CO2 saved cycling 10 km?', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['1 kg', '2 kg', '5 kg', '10 kg'], correct: 1, difficulty: 'Hard', explanation: 'Cycling 10 km saves ~2 kg CO2.' },
      { id: 4, text: 'Average Indian CO2 footprint?', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['2 tons', '5 tons', '10 tons', '20 tons'], correct: 0, difficulty: 'Medium', explanation: 'Average Indian: 2 tons/year (vs 16 in USA).' },
      { id: 5, text: 'Carpooling impact? ', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['No impact', '25%', '50%', '75%'], correct: 3, difficulty: 'Medium', explanation: 'Carpooling (4 people) = 75% reduction.' },
      { id: 6, text: 'Public transport benefit?', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300', options: ['Traffic', 'Emissions', 'Saves money', 'All'], correct: 3, difficulty: 'Hard', explanation: 'Multiple benefits for environment/economy.' }
    ]
  },
  {
    id: 'energy',
    name: '⚡ Energy Efficiency',
    icon: '⚡',
    description: 'Reduce home energy consumption',
    image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=400',
    topic: 'Energy Efficiency & Conservation',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'LED vs incandescent saving?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['10%', '25%', '50-80%', '100%'], correct: 2, difficulty: 'Medium', explanation: 'LEDs use 75-80% less energy.' },
      { id: 2, text: 'Highest home energy use?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['Lights', 'AC/Heat', 'Fridge', 'Water heater'], correct: 1, difficulty: 'Easy', explanation: 'AC/Heat = 42-48% of home use.' },
      { id: 3, text: '1°C AC adjust saves?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['2%', '5%', '10%', '25%'], correct: 2, difficulty: 'Hard', explanation: 'Each 1°C increase saves 5-10%.' },
      { id: 4, text: 'Phantom power happens when?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['On only', 'Standby', '24/7 plugged', 'Never'], correct: 2, difficulty: 'Medium', explanation: 'Standby devices use 5-10% total energy.' },
      { id: 5, text: 'Natural light benefits?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['Free', 'Healthy', 'Reduces electricity', 'All'], correct: 3, difficulty: 'Easy', explanation: 'Multiple health and economic benefits.' },
      { id: 6, text: 'Smart power strips save?', image: 'https://images.unsplash.com/photo-1461749007519-f2ea6eea8e38?w=300', options: ['5%', '10%', '20-30%', '50%'], correct: 2, difficulty: 'Medium', explanation: 'Smart strips eliminate phantom loads.' }
    ]
  },
  {
    id: 'community',
    name: '🤝 Community Action',
    icon: '🤝',
    description: 'Participate in community environmental action',
    image: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400',
    topic: 'Community Environmental Action',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'Community waste generation yearly?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['100 kg', '500 kg', '1 ton+', 'Varies'], correct: 3, difficulty: 'Medium', explanation: 'Varies by community size/consumption.' },
      { id: 2, text: 'Best cleanup organization?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['Alone', 'Friends', 'Community', 'Professional'], correct: 2, difficulty: 'Easy', explanation: 'Community involvement increases impact.' },
      { id: 3, text: 'Collected waste handling?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['Burn', 'Bury', 'Segregate/recycle', 'Dump'], correct: 2, difficulty: 'Medium', explanation: 'Proper segregation is environmentally sound.' },
      { id: 4, text: 'Cleanup activity benefits?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['Exercise', 'Mental health', 'Bonding', 'All'], correct: 3, difficulty: 'Easy', explanation: 'Physical, mental, and social benefits.' },
      { id: 5, text: 'Cleanup frequency?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['Monthly', 'Quarterly', 'Yearly', 'As needed'], correct: 0, difficulty: 'Medium', explanation: 'Monthly = maintains environment/habits.' },
      { id: 6, text: 'Success metric?', image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300', options: ['Waste', 'People', 'Impact', 'All'], correct: 3, difficulty: 'Hard', explanation: 'All metrics = quantity, participation, impact.' }
    ]
  },
  {
    id: 'education',
    name: '📚 Eco Education',
    icon: '📚',
    description: 'Create educational environmental content',
    image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=400',
    topic: 'Environmental Awareness & Education',
    duration: '15 minutes',
    questions: [
      { id: 1, text: 'Most effective education?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['Lectures', 'Videos', 'Hands-on', 'All'], correct: 2, difficulty: 'Medium', explanation: 'Hands-on creates lasting learning.' },
      { id: 2, text: 'Good environmental poster?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['Colorful', 'Text heavy', 'Message + visuals', 'Complex data'], correct: 2, difficulty: 'Easy', explanation: 'Clear message + visuals work best.' },
      { id: 3, text: 'Optimal social video length?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['10 min', '5 min', '15-30 sec', '60+ sec'], correct: 2, difficulty: 'Medium', explanation: '15-30 sec works best for social media.' },
      { id: 4, text: 'Target audience for education?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['Schools', 'All ages', 'Adults', 'Kids'], correct: 1, difficulty: 'Easy', explanation: 'Relevant for all age groups.' },
      { id: 5, text: 'Measure educational impact?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['Views', 'Engagement + behavior', 'Reach', 'Likes'], correct: 1, difficulty: 'Hard', explanation: 'Real impact = behavior change.' },
      { id: 6, text: 'Best eco-content platform?', image: 'https://images.unsplash.com/photo-1524178232363-1601ae80e659?w=300', options: ['Twitter', 'Instagram', 'YouTube', 'All'], correct: 3, difficulty: 'Medium', explanation: 'Multi-platform reaches diverse audiences.' }
    ]
  }
];

// Export for Node.js and browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = QUIZ_MODULES;
}
