export const kpiData = {
  averageRating: 4.6,
  totalReviews: 1247,
  positivePercentage: 87,
  negativePercentage: 13,
};

export const sentimentTrendData = [
  { month: 'Jan', positive: 85, negative: 15, neutral: 10 },
  { month: 'Feb', positive: 82, negative: 18, neutral: 12 },
  { month: 'Mar', positive: 88, negative: 12, neutral: 8 },
  { month: 'Apr', positive: 90, negative: 10, neutral: 7 },
  { month: 'May', positive: 87, negative: 13, neutral: 9 },
  { month: 'Jun', positive: 89, negative: 11, neutral: 8 },
];

export const sentimentDistribution = [
  { name: 'Positive', value: 87, color: '#6366f1' },
  { name: 'Negative', value: 13, color: '#ef4444' },
];

export const platformReviews = {
  google: [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Absolutely love this product! The quality exceeded my expectations and delivery was super fast.',
      date: '2024-10-28',
      platform: 'Google',
    },
    {
      id: 2,
      name: 'Mike Chen',
      rating: 4,
      text: 'Great product overall. The only minor issue was the packaging, but the item itself is fantastic.',
      date: '2024-10-27',
      platform: 'Google',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'Customer service was exceptional. They helped me choose the right product and it arrived quickly.',
      date: '2024-10-26',
      platform: 'Google',
    },
  ],
  trustpilot: [
    {
      id: 4,
      name: 'David Thompson',
      rating: 5,
      text: 'Outstanding quality and value for money. Would definitely recommend to friends and family.',
      date: '2024-10-28',
      platform: 'Trustpilot',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      rating: 4,
      text: 'Very satisfied with my purchase. Shipping took a bit longer than expected but worth the wait.',
      date: '2024-10-25',
      platform: 'Trustpilot',
    },
    {
      id: 6,
      name: 'James Wilson',
      rating: 5,
      text: 'Best purchase I\'ve made this year. The attention to detail is impressive.',
      date: '2024-10-24',
      platform: 'Trustpilot',
    },
  ],
  amazon: [
    {
      id: 7,
      name: 'Jessica Martinez',
      rating: 5,
      text: 'Exactly as described! The product quality is top-notch and shipping was faster than promised.',
      date: '2024-10-27',
      platform: 'Amazon',
    },
    {
      id: 8,
      name: 'Robert Taylor',
      rating: 3,
      text: 'Product is decent but I expected more based on the reviews. It\'s okay for the price.',
      date: '2024-10-26',
      platform: 'Amazon',
    },
    {
      id: 9,
      name: 'Amanda Brown',
      rating: 5,
      text: 'Brilliant! This has made my life so much easier. Highly recommend for anyone looking for quality.',
      date: '2024-10-23',
      platform: 'Amazon',
    },
  ],
  yelp: [
    {
      id: 10,
      name: 'Chris Davis',
      rating: 4,
      text: 'Good experience overall. The product works well but customer support could be more responsive.',
      date: '2024-10-25',
      platform: 'Yelp',
    },
    {
      id: 11,
      name: 'Maria Garcia',
      rating: 5,
      text: 'Exceptional service and product quality. This company really cares about their customers.',
      date: '2024-10-24',
      platform: 'Yelp',
    },
    {
      id: 12,
      name: 'Tom Williams',
      rating: 5,
      text: 'Five stars all the way! Can\'t fault anything about this purchase.',
      date: '2024-10-22',
      platform: 'Yelp',
    },
  ],
  shopify: [
    {
      id: 13,
      name: 'Rachel Green',
      rating: 5,
      text: 'Amazing shopping experience! The product arrived exactly as described and the quality is outstanding.',
      date: '2024-10-28',
      platform: 'Shopify',
    },
    {
      id: 14,
      name: 'Kevin Park',
      rating: 4,
      text: 'Great product, fast shipping. Only minor issue was the tracking information.',
      date: '2024-10-26',
      platform: 'Shopify',
    },
    {
      id: 15,
      name: 'Sophie Turner',
      rating: 5,
      text: 'Best purchase this month! Exceeded all my expectations.',
      date: '2024-10-25',
      platform: 'Shopify',
    },
  ],
  g2: [
    {
      id: 16,
      name: 'Michael Scott',
      rating: 5,
      text: 'Revolutionary software! Has transformed our business operations completely.',
      date: '2024-10-27',
      platform: 'G2',
    },
    {
      id: 17,
      name: 'Pam Beesly',
      rating: 4,
      text: 'Very intuitive interface. Some features could be more robust, but overall excellent.',
      date: '2024-10-24',
      platform: 'G2',
    },
    {
      id: 18,
      name: 'Jim Halpert',
      rating: 5,
      text: 'Customer support is top-notch. They helped us integrate seamlessly.',
      date: '2024-10-23',
      platform: 'G2',
    },
  ],
  yotpo: [
    {
      id: 19,
      name: 'Lauren Adams',
      rating: 5,
      text: 'Love everything about this product! Quality, design, and functionality are all perfect.',
      date: '2024-10-26',
      platform: 'Yotpo',
    },
    {
      id: 20,
      name: 'Marcus Johnson',
      rating: 3,
      text: 'Good product but took longer to arrive than expected. Quality is good though.',
      date: '2024-10-25',
      platform: 'Yotpo',
    },
    {
      id: 21,
      name: 'Nina Patel',
      rating: 5,
      text: 'Highly recommend! The team clearly cares about quality and customer satisfaction.',
      date: '2024-10-22',
      platform: 'Yotpo',
    },
  ],
};

export const aiInsights = [
  'Customers consistently praise product quality and attention to detail',
  '87% positive sentiment shows strong customer satisfaction',
  'Delivery speed mentioned as a key strength in recent reviews',
  'Minor concern: A few customers mention longer shipping times',
  'Customer service receives excellent ratings across all platforms',
];

export const problemDetection = [
  { issue: 'Delivery Delays', count: 23, severity: 'high' },
  { issue: 'Product Quality', count: 12, severity: 'medium' },
  { issue: 'Support Quality', count: 8, severity: 'low' },
  { issue: 'Packaging Issues', count: 15, severity: 'medium' },
  { issue: 'Price Concerns', count: 6, severity: 'low' },
];

export const autoSummary = {
  lastUpdated: '3 hours ago',
  positiveHighlights: [
    'Fast delivery and excellent packaging',
    'High-quality products that exceed expectations',
    'Responsive and helpful customer service team',
    'Great value for money',
  ],
  negativeHighlights: [
    'Some customers experienced delivery delays',
    'Occasional product quality inconsistencies',
    'Support response time could be improved',
    'Packaging needs enhancement in some cases',
  ],
  summary: 'Over the past 7 days, customers have shown strong satisfaction with product quality and delivery speed. The majority of reviews highlight excellent packaging and responsive customer service. However, a small percentage of customers mentioned delivery delays and occasional quality inconsistencies. Overall sentiment remains highly positive at 87%, with customers appreciating the value and attention to detail.',
};
