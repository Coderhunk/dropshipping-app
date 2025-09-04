const sampleListing=[
{
    title: "Oversized T-Shirt",
    description: "Comfortable oversized tee with breathable cotton fabric.",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1666358085449-a10a39f33942?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category:"men"
},
{
    title: "Floral Summer Dress",
    description: "Lightweight floral dress with a flowy fit, perfect for casual outings.",
    price: 1299,
    imageUrl: "https://images.unsplash.com/photo-1511130558090-00af810c21b1?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Casual Crop Top",
    description: "Trendy cotton crop top with a relaxed fit for everyday wear.",
    price: 599,
    imageUrl: "https://images.unsplash.com/photo-1673925205809-601b5a22eb61?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
  },
  {
    title: "Maxi Skirt",
    description: "Elegant high-waisted maxi skirt with a flowy silhouette.",
    price: 1199,
    imageUrl: "https://images.unsplash.com/photo-1649899240929-a19a0dcf02fb?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
  },
  {
    title: "Denim Jacket",
    description: "Classic denim jacket with button-up front, perfect for layering.",
    price: 1499,
    imageUrl: "https://images.unsplash.com/photo-1587155471946-9e8d4d1132fa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Pleated Midi Skirt",
    description: "Chic pleated midi skirt suitable for office and casual outings.",
    price: 1299,
    imageUrl: "https://images.unsplash.com/photo-1582142306909-195724d33ffc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Off-Shoulder Top",
    description: "Stylish off-shoulder top with ruffle detail for a feminine look.",
    price: 699,
    imageUrl: "https://images.unsplash.com/photo-1587070297440-7b8a62eb01c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Cotton Summer Dress",
    description: "Comfortable cotton dress with floral prints, ideal for summer.",
    price: 1099,
    imageUrl: "https://images.unsplash.com/photo-1604506272685-a999a4d122e7?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "High-Waist Shorts",
    description: "Casual high-waist shorts made from breathable fabric.",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1585145197502-8f36802f0a26?q=80&w=668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Blazer Jacket",
    description: "Tailored blazer jacket, perfect for formal and semi-formal occasions.",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1715765113469-63b2da1ff81c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Knitted Sweater",
    description: "Warm knitted sweater with a cozy fit for cooler days.",
    price: 1399,
    imageUrl: "https://images.unsplash.com/photo-1687275159654-13e292177bfc?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Wrap Dress",
    description: "Elegant wrap dress with tie-waist, suitable for parties and dinners.",
    price: 1599,
    imageUrl: "https://images.unsplash.com/photo-1508829298730-713792c22189?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Silk Scarf",
    description: "Soft silk scarf with vibrant prints to accessorize any outfit.",
    price: 499,
    imageUrl: "https://images.unsplash.com/photo-1566534335938-05f1f2949435?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
{
    title: "Leather Handbag",
    description: "Stylish leather handbag with multiple compartments for daily use.",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1751522925876-79bfeae6fbfb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "women"
},
  {
    title: "Slim Fit Jeans",
    description: "Classic blue denim jeans with a modern slim fit cut.",
    price: 1499,
    imageUrl: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Running Shoes",
    description: "Lightweight running shoes with cushioned sole for comfort.",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Leather Wallet",
    description: "Durable brown leather wallet with multiple compartments.",
    price: 999,
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Analog Watch",
    description: "Stylish analog wristwatch with stainless steel strap.",
    price: 2199,
    imageUrl: "https://images.unsplash.com/photo-1696774690902-6e2057307e20?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Bluetooth Earbuds",
    description: "Wireless earbuds with noise cancellation and long battery life.",
    price: 2999,
    imageUrl: "https://images.unsplash.com/photo-1632200004922-bc18602c79fc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Gaming Mouse",
    description: "High precision gaming mouse with customizable RGB lighting.",
    price: 1599,
    imageUrl: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Mechanical Keyboard",
    description: "Mechanical keyboard with tactile switches and LED backlight.",
    price: 3499,
    imageUrl: "https://images.unsplash.com/photo-1558050032-160f36233a07?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Smartphone Case",
    description: "Shockproof silicone case for modern smartphones.",
    price: 499,
    imageUrl: "https://images.unsplash.com/photo-1619510077427-fb14470ce48e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Wireless Charger",
    description: "Fast wireless charging pad compatible with Qi devices.",
    price: 1299,
    imageUrl: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Backpack",
    description: "Spacious and durable backpack for daily use and travel.",
    price: 1899,
    imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Sunglasses",
    description: "UV-protected stylish sunglasses with black frame.",
    price: 899,
    imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Formal Shirt",
    description: "White formal shirt tailored for comfort and elegance.",
    price: 1199,
    imageUrl: "https://images.unsplash.com/photo-1602810320073-1230c46d89d4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Hoodie",
    description: "Casual hoodie with soft fleece lining for extra warmth.",
    price: 1599,
    imageUrl: "https://images.unsplash.com/photo-1542406775-ade58c52d2e4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Sneakers",
    description: "Trendy sneakers suitable for everyday wear.",
    price: 2099,
    imageUrl: "https://images.unsplash.com/photo-1465453869711-7e174808ace9?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "men"
  },
  {
    title: "Sports Watch",
    description: "Digital sports watch with stopwatch and water resistance.",
    price: 1799,
    imageUrl: "https://images.unsplash.com/photo-1669480380743-f76990b9bc44?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Laptop Sleeve",
    description: "Protective laptop sleeve with cushioned interior.",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1675668409245-955188b96bf6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Power Bank",
    description: "10000mAh power bank with fast charging support.",
    price: 1399,
    imageUrl: "https://images.unsplash.com/photo-1585995603413-eb35b5f4a50b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Office Chair",
    description: "Ergonomic office chair with adjustable height and armrests.",
    price: 5999,
    imageUrl: "https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Table Lamp",
    description: "Modern LED table lamp with adjustable brightness.",
    price: 999,
    imageUrl: "https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Bedside Table",
    description: "Compact wooden bedside table with drawer storage.",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1455792244736-3ed96c3d7f7e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Coffee Maker",
    description: "Automatic coffee maker with multiple brewing options.",
    price: 4299,
    imageUrl: "https://images.unsplash.com/photo-1608354580875-30bd4168b351?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Electric Kettle",
    description: "1.5L electric kettle with quick boil technology.",
    price: 1599,
    imageUrl: "https://images.unsplash.com/photo-1647619124290-10fb9273b4b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Cookware Set",
    description: "Non-stick cookware set with frying pan and saucepan.",
    price: 3799,
    imageUrl: "https://images.unsplash.com/photo-1584990347955-2ec0431a6e8f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Dinner Set",
    description: "16-piece ceramic dinner set with elegant design.",
    price: 2999,
    imageUrl: "https://images.unsplash.com/photo-1617784625140-515e220ba148?q=80&w=1334&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Vacuum Cleaner",
    description: "Compact vacuum cleaner with strong suction power.",
    price: 4499,
    imageUrl: "https://images.unsplash.com/photo-1722710070534-e31f0290d8de?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Air Fryer",
    description: "Healthy air fryer with low oil cooking technology.",
    price: 5999,
    imageUrl: "https://images.unsplash.com/photo-1695089028114-ce28248f0ab9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Ceiling Fan",
    description: "Energy-efficient ceiling fan with stylish blades.",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1609519479841-5fd3b2884e17?q=80&w=986&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "others"
  },
  {
    title: "Refrigerator",
    description: "Double door refrigerator with large storage capacity.",
    price: 24999,
    imageUrl: "https://images.unsplash.com/photo-1630459065645-549fe5a56db4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Microwave Oven",
    description: "Convection microwave oven with grill function.",
    price: 8499,
    imageUrl: "https://images.unsplash.com/photo-1690731849383-514935755156?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Smart TV",
    description: "Full HD Smart TV with built-in streaming apps.",
    price: 17999,
    imageUrl: "https://images.unsplash.com/photo-1646861039459-fd9e3aabf3fb?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Headphones",
    description: "Over-ear headphones with deep bass and comfort fit.",
    price: 2599,
    imageUrl: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Tablet",
    description: "10-inch tablet with powerful processor and long battery life.",
    price: 15999,
    imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "Smartphone",
    description: "Latest smartphone with AMOLED display and fast charging.",
    price: 24999,
    imageUrl: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  },
  {
    title: "DSLR Camera",
    description: "Professional DSLR camera with 24MP lens.",
    price: 45999,
    imageUrl: "https://images.unsplash.com/photo-1593449651424-adb56e5001aa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "electronics"
  }
]

module.exports = {data:sampleListing}
