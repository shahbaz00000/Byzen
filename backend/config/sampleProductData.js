
import mongoose from "mongoose";

const sellerId = new mongoose.Types.ObjectId().toString();

const products = [
  // ========== ELECTRONICS (30) ==========
  {
    title: "Samsung Galaxy S24",        
    description: "Premium Android smartphone with an advanced camera.",
    price: 79999,
    discountPrice: 74999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
      publicIds: "demo/electronics/1"
    }],
    stock: 25,
    brand: "Samsung",
    sku: "BYZ-ELEC-001",
    ratings: 4.5,
    numReviews: 20,
    isActive: true
  },
  {
    title: "iPhone 15",
    description: "Apple smartphone with powerful performance and excellent camera.",
    price: 69999,
    discountPrice: 65999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
      publicIds: "demo/electronics/2"
    }],
    stock: 20,
    brand: "Apple",
    sku: "BYZ-ELEC-002",
    ratings: 4.8,
    numReviews: 35,
    isActive: true
  },
  {
    title: "HP Pavilion Laptop",
    description: "Laptop suitable for office work, programming and everyday productivity.",
    price: 65000,
    discountPrice: 59999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      publicIds: "demo/electronics/3"
    }],
    stock: 15,
    brand: "HP",
    sku: "BYZ-ELEC-003",
    ratings: 4.3,
    numReviews: 18,
    isActive: true
  },
  {
    title: "Dell Inspiron 15",
    description: "Reliable laptop for students and professionals.",
    price: 58000,
    discountPrice: 54999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
      publicIds: "demo/electronics/4"
    }],
    stock: 18,
    brand: "Dell",
    sku: "BYZ-ELEC-004",
    ratings: 4.2,
    numReviews: 12,
    isActive: true
  },
  {
    title: "Sony Wireless Headphones",
    description: "Wireless headphones with immersive sound quality.",
    price: 5999,
    discountPrice: 4999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      publicIds: "demo/electronics/5"
    }],
    stock: 40,
    brand: "Sony",
    sku: "BYZ-ELEC-005",
    ratings: 4.6,
    numReviews: 40,
    isActive: true
  },
  {
    title: "Boat Rockerz 450",
    description: "Comfortable wireless headphones for daily music listening.",
    price: 1999,
    discountPrice: 1499,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
      publicIds: "demo/electronics/6"
    }],
    stock: 50,
    brand: "boAt",
    sku: "BYZ-ELEC-006",
    ratings: 4.1,
    numReviews: 30,
    isActive: true
  },
  {
    title: "Apple Watch SE",
    description: "Smartwatch with fitness tracking and notification features.",
    price: 24999,
    discountPrice: 21999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      publicIds: "demo/electronics/7"
    }],
    stock: 12,
    brand: "Apple",
    sku: "BYZ-ELEC-007",
    ratings: 4.7,
    numReviews: 22,
    isActive: true
  },
  {
    title: "Samsung Galaxy Watch",
    description: "Smartwatch with health monitoring and fitness features.",
    price: 15999,
    discountPrice: 13999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
      publicIds: "demo/electronics/8"
    }],
    stock: 17,
    brand: "Samsung",
    sku: "BYZ-ELEC-008",
    ratings: 4.3,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Logitech Wireless Mouse",
    description: "Ergonomic wireless mouse for everyday computing.",
    price: 1299,
    discountPrice: 999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
      publicIds: "demo/electronics/9"
    }],
    stock: 60,
    brand: "Logitech",
    sku: "BYZ-ELEC-009",
    ratings: 4.4,
    numReviews: 28,
    isActive: true
  },
  {
    title: "Mechanical Gaming Keyboard",
    description: "RGB mechanical keyboard for gaming and typing.",
    price: 3999,
    discountPrice: 3499,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
      publicIds: "demo/electronics/10"
    }],
    stock: 30,
    brand: "Redragon",
    sku: "BYZ-ELEC-010",
    ratings: 4.5,
    numReviews: 19,
    isActive: true
  },
  {
    title: "Canon DSLR Camera",
    description: "Digital camera for photography enthusiasts.",
    price: 49999,
    discountPrice: 45999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
      publicIds: "demo/electronics/11"
    }],
    stock: 8,
    brand: "Canon",
    sku: "BYZ-ELEC-011",
    ratings: 4.6,
    numReviews: 14,
    isActive: true
  },
  {
    title: "Nikon Mirrorless Camera",
    description: "Mirrorless camera for professional-quality photography.",
    price: 89999,
    discountPrice: 84999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
      publicIds: "demo/electronics/12"
    }],
    stock: 7,
    brand: "Nikon",
    sku: "BYZ-ELEC-012",
    ratings: 4.8,
    numReviews: 11,
    isActive: true
  },
  {
    title: "iPad 10th Generation",
    description: "Tablet for entertainment, learning and productivity.",
    price: 39999,
    discountPrice: 36999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
      publicIds: "demo/electronics/13"
    }],
    stock: 14,
    brand: "Apple",
    sku: "BYZ-ELEC-013",
    ratings: 4.5,
    numReviews: 17,
    isActive: true
  },
  {
    title: "Samsung Galaxy Tab",
    description: "Android tablet with a large display for entertainment.",
    price: 29999,
    discountPrice: 26999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
      publicIds: "demo/electronics/14"
    }],
    stock: 16,
    brand: "Samsung",
    sku: "BYZ-ELEC-014",
    ratings: 4.2,
    numReviews: 13,
    isActive: true
  },
  {
    title: "JBL Bluetooth Speaker",
    description: "Portable speaker with powerful audio performance.",
    price: 3499,
    discountPrice: 2999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
      publicIds: "demo/electronics/15"
    }],
    stock: 45,
    brand: "JBL",
    sku: "BYZ-ELEC-015",
    ratings: 4.5,
    numReviews: 32,
    isActive: true
  },
  {
    title: "OnePlus Nord Buds",
    description: "True wireless earbuds with clear sound quality.",
    price: 2999,
    discountPrice: 2499,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
      publicIds: "demo/electronics/16"
    }],
    stock: 35,
    brand: "OnePlus",
    sku: "BYZ-ELEC-016",
    ratings: 4.3,
    numReviews: 21,
    isActive: true
  },
  {
    title: "LG Smart LED TV",
    description: "Smart television for streaming and entertainment.",
    price: 45999,
    discountPrice: 41999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800",
      publicIds: "demo/electronics/17"
    }],
    stock: 10,
    brand: "LG",
    sku: "BYZ-ELEC-017",
    ratings: 4.4,
    numReviews: 15,
    isActive: true
  },
  {
    title: "Mi 4K Smart TV",
    description: "4K smart television with vivid picture quality.",
    price: 32999,
    discountPrice: 29999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800",
      publicIds: "demo/electronics/18"
    }],
    stock: 11,
    brand: "Xiaomi",
    sku: "BYZ-ELEC-018",
    ratings: 4.2,
    numReviews: 12,
    isActive: true
  },
  {
    title: "TP-Link WiFi Router",
    description: "High-speed wireless router for home and office.",
    price: 2499,
    discountPrice: 1999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=800",
      publicIds: "demo/electronics/19"
    }],
    stock: 32,
    brand: "TP-Link",
    sku: "BYZ-ELEC-019",
    ratings: 4.1,
    numReviews: 18,
    isActive: true
  },
  {
    title: "Portable SSD 1TB",
    description: "External solid-state drive for fast data storage.",
    price: 8999,
    discountPrice: 7999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800",
      publicIds: "demo/electronics/20"
    }],
    stock: 22,
    brand: "Samsung",
    sku: "BYZ-ELEC-020",
    ratings: 4.6,
    numReviews: 25,
    isActive: true
  },
  {
    title: "SanDisk 128GB Pendrive",
    description: "Portable USB storage device for files and documents.",
    price: 999,
    discountPrice: 799,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1618410320928-25228d811631?w=800",
      publicIds: "demo/electronics/21"
    }],
    stock: 70,
    brand: "SanDisk",
    sku: "BYZ-ELEC-021",
    ratings: 4.2,
    numReviews: 29,
    isActive: true
  },
  {
    title: "Anker Power Bank",
    description: "Portable power bank for charging smartphones.",
    price: 2499,
    discountPrice: 2199,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800",
      publicIds: "demo/electronics/22"
    }],
    stock: 28,
    brand: "Anker",
    sku: "BYZ-ELEC-022",
    ratings: 4.5,
    numReviews: 19,
    isActive: true
  },
  {
    title: "Portronics Laptop Stand",
    description: "Adjustable stand for comfortable laptop usage.",
    price: 1499,
    discountPrice: 1199,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800",
      publicIds: "demo/electronics/23"
    }],
    stock: 40,
    brand: "Portronics",
    sku: "BYZ-ELEC-023",
    ratings: 4.3,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Realme Smartphone",
    description: "Feature-packed smartphone for everyday use.",
    price: 18999,
    discountPrice: 16999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",
      publicIds: "demo/electronics/24"
    }],
    stock: 21,
    brand: "Realme",
    sku: "BYZ-ELEC-024",
    ratings: 4.2,
    numReviews: 24,
    isActive: true
  },
  {
    title: "ASUS Gaming Laptop",
    description: "High-performance laptop designed for gaming.",
    price: 89999,
    discountPrice: 82999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
      publicIds: "demo/electronics/25"
    }],
    stock: 9,
    brand: "ASUS",
    sku: "BYZ-ELEC-025",
    ratings: 4.7,
    numReviews: 14,
    isActive: true
  },
  {
    title: "Acer Monitor 24 Inch",
    description: "Full HD monitor for work and entertainment.",
    price: 11999,
    discountPrice: 10999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800",
      publicIds: "demo/electronics/26"
    }],
    stock: 13,
    brand: "Acer",
    sku: "BYZ-ELEC-026",
    ratings: 4.3,
    numReviews: 10,
    isActive: true
  },
  {
    title: "GoPro Action Camera",
    description: "Compact action camera for outdoor adventures.",
    price: 29999,
    discountPrice: 27999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
      publicIds: "demo/electronics/27"
    }],
    stock: 6,
    brand: "GoPro",
    sku: "BYZ-ELEC-027",
    ratings: 4.6,
    numReviews: 12,
    isActive: true
  },
  {
    title: "Philips Trimmer",
    description: "Rechargeable grooming trimmer for men.",
    price: 1799,
    discountPrice: 1499,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=800",
      publicIds: "demo/electronics/28"
    }],
    stock: 42,
    brand: "Philips",
    sku: "BYZ-ELEC-028",
    ratings: 4.2,
    numReviews: 17,
    isActive: true
  },
  {
    title: "Dyson Hair Dryer",
    description: "Premium hair dryer with advanced styling technology.",
    price: 29999,
    discountPrice: 27999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800",
      publicIds: "demo/electronics/29"
    }],
    stock: 5,
    brand: "Dyson",
    sku: "BYZ-ELEC-029",
    ratings: 4.8,
    numReviews: 9,
    isActive: true
  },
  {
    title: "Kindle E-reader",
    description: "Portable e-reader for reading digital books.",
    price: 12999,
    discountPrice: 11999,
    category: "6b1290a446bc670635874366",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800",
      publicIds: "demo/electronics/30"
    }],
    stock: 19,
    brand: "Amazon",
    sku: "BYZ-ELEC-030",
    ratings: 4.5,
    numReviews: 21,
    isActive: true
  },

  // ========== FASHION (30) ==========
  {
    title: "Men Casual T-Shirt",
    description: "Comfortable cotton casual t-shirt for everyday wear.",
    price: 799,
    discountPrice: 599,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
      publicIds: "demo/fashion/1"
    }],
    stock: 50,
    brand: "Roadster",
    sku: "BYZ-FASH-001",
    ratings: 4.2,
    numReviews: 20,
    isActive: true
  },
  {
    title: "Women Floral Dress",
    description: "Elegant floral dress for casual occasions.",
    price: 1999,
    discountPrice: 1599,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
      publicIds: "demo/fashion/2"
    }],
    stock: 25,
    brand: "Tokyo Talkies",
    sku: "BYZ-FASH-002",
    ratings: 4.5,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Men Slim Fit Jeans",
    description: "Stylish slim-fit denim jeans for men.",
    price: 1799,
    discountPrice: 1499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
      publicIds: "demo/fashion/3"
    }],
    stock: 30,
    brand: "Levis",
    sku: "BYZ-FASH-003",
    ratings: 4.3,
    numReviews: 22,
    isActive: true
  },
  {
    title: "Women Skinny Jeans",
    description: "Stretchable skinny-fit jeans for women.",
    price: 1699,
    discountPrice: 1399,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
      publicIds: "demo/fashion/4"
    }],
    stock: 28,
    brand: "ONLY",
    sku: "BYZ-FASH-004",
    ratings: 4.1,
    numReviews: 19,
    isActive: true
  },
  {
    title: "Men Formal Shirt",
    description: "Classic formal shirt for office and business wear.",
    price: 1499,
    discountPrice: 1199,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=800",
      publicIds: "demo/fashion/5"
    }],
    stock: 35,
    brand: "Van Heusen",
    sku: "BYZ-FASH-005",
    ratings: 4.4,
    numReviews: 15,
    isActive: true
  },
  {
    title: "Women Kurti",
    description: "Traditional printed kurti for daily wear.",
    price: 999,
    discountPrice: 799,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1583391733956-6c78276477e4?w=800",
      publicIds: "demo/fashion/6"
    }],
    stock: 40,
    brand: "Biba",
    sku: "BYZ-FASH-006",
    ratings: 4.3,
    numReviews: 25,
    isActive: true
  },
  {
    title: "Men Sports Shoes",
    description: "Lightweight sports shoes for running and training.",
    price: 2499,
    discountPrice: 1999,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      publicIds: "demo/fashion/7"
    }],
    stock: 22,
    brand: "Puma",
    sku: "BYZ-FASH-007",
    ratings: 4.6,
    numReviews: 31,
    isActive: true
  },
  {
    title: "Women Running Shoes",
    description: "Comfortable running shoes with cushioned soles.",
    price: 2999,
    discountPrice: 2499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
      publicIds: "demo/fashion/8"
    }],
    stock: 18,
    brand: "Adidas",
    sku: "BYZ-FASH-008",
    ratings: 4.4,
    numReviews: 17,
    isActive: true
  },
  {
    title: "Leather Handbag",
    description: "Stylish handbag for everyday use.",
    price: 3499,
    discountPrice: 2999,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
      publicIds: "demo/fashion/9"
    }],
    stock: 15,
    brand: "Lavie",
    sku: "BYZ-FASH-009",
    ratings: 4.5,
    numReviews: 14,
    isActive: true
  },
  {
    title: "Women Shoulder Bag",
    description: "Compact shoulder bag with a modern design.",
    price: 1999,
    discountPrice: 1699,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
      publicIds: "demo/fashion/10"
    }],
    stock: 20,
    brand: "Caprese",
    sku: "BYZ-FASH-010",
    ratings: 4.2,
    numReviews: 18,
    isActive: true
  },
  {
    title: "Men Denim Jacket",
    description: "Casual denim jacket for a fashionable look.",
    price: 2999,
    discountPrice: 2499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      publicIds: "demo/fashion/11"
    }],
    stock: 14,
    brand: "Levis",
    sku: "BYZ-FASH-011",
    ratings: 4.4,
    numReviews: 12,
    isActive: true
  },
  {
    title: "Women Winter Jacket",
    description: "Warm winter jacket for cold weather.",
    price: 3999,
    discountPrice: 3499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=800",
      publicIds: "demo/fashion/12"
    }],
    stock: 12,
    brand: "Allen Solly",
    sku: "BYZ-FASH-012",
    ratings: 4.5,
    numReviews: 11,
    isActive: true
  },
  {
    title: "Men Cotton Hoodie",
    description: "Soft cotton hoodie for casual styling.",
    price: 1599,
    discountPrice: 1299,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
      publicIds: "demo/fashion/13"
    }],
    stock: 30,
    brand: "HRX",
    sku: "BYZ-FASH-013",
    ratings: 4.3,
    numReviews: 20,
    isActive: true
  },
  {
    title: "Women Crop Top",
    description: "Trendy crop top for casual outfits.",
    price: 899,
    discountPrice: 699,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
      publicIds: "demo/fashion/14"
    }],
    stock: 35,
    brand: "H&M",
    sku: "BYZ-FASH-014",
    ratings: 4.1,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Men Running Shorts",
    description: "Breathable shorts for workouts and running.",
    price: 999,
    discountPrice: 799,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
      publicIds: "demo/fashion/15"
    }],
    stock: 40,
    brand: "Nike",
    sku: "BYZ-FASH-015",
    ratings: 4.2,
    numReviews: 13,
    isActive: true
  },
  {
    title: "Women Yoga Leggings",
    description: "Stretchable leggings for yoga and fitness.",
    price: 1299,
    discountPrice: 999,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1506629905607-d9f6c2e9e4c6?w=800",
      publicIds: "demo/fashion/16"
    }],
    stock: 32,
    brand: "HRX",
    sku: "BYZ-FASH-016",
    ratings: 4.4,
    numReviews: 17,
    isActive: true
  },
  {
    title: "Men Leather Wallet",
    description: "Compact wallet with multiple card slots.",
    price: 1199,
    discountPrice: 899,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
      publicIds: "demo/fashion/17"
    }],
    stock: 26,
    brand: "Woodland",
    sku: "BYZ-FASH-017",
    ratings: 4.3,
    numReviews: 15,
    isActive: true
  },
  {
    title: "Women Sunglasses",
    description: "Fashion sunglasses for outdoor use.",
    price: 1499,
    discountPrice: 1199,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      publicIds: "demo/fashion/18"
    }],
    stock: 24,
    brand: "Fastrack",
    sku: "BYZ-FASH-018",
    ratings: 4.2,
    numReviews: 19,
    isActive: true
  },
  {
    title: "Men Analog Watch",
    description: "Classic analog wristwatch for everyday wear.",
    price: 2499,
    discountPrice: 1999,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      publicIds: "demo/fashion/19"
    }],
    stock: 16,
    brand: "Fossil",
    sku: "BYZ-FASH-019",
    ratings: 4.5,
    numReviews: 14,
    isActive: true
  },
  {
    title: "Women Wrist Watch",
    description: "Elegant wristwatch with a stylish dial.",
    price: 2999,
    discountPrice: 2499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
      publicIds: "demo/fashion/20"
    }],
    stock: 18,
    brand: "Titan",
    sku: "BYZ-FASH-020",
    ratings: 4.6,
    numReviews: 20,
    isActive: true
  },
  {
    title: "Men Casual Sneakers",
    description: "Everyday sneakers with a comfortable fit.",
    price: 2199,
    discountPrice: 1799,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800",
      publicIds: "demo/fashion/21"
    }],
    stock: 20,
    brand: "Puma",
    sku: "BYZ-FASH-021",
    ratings: 4.3,
    numReviews: 18,
    isActive: true
  },
  {
    title: "Women Flat Sandals",
    description: "Comfortable flat sandals for daily wear.",
    price: 999,
    discountPrice: 799,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800",
      publicIds: "demo/fashion/22"
    }],
    stock: 30,
    brand: "Bata",
    sku: "BYZ-FASH-022",
    ratings: 4.1,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Men Traditional Kurta",
    description: "Traditional kurta for festivals and celebrations.",
    price: 1799,
    discountPrice: 1499,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800",
      publicIds: "demo/fashion/23"
    }],
    stock: 17,
    brand: "Manyavar",
    sku: "BYZ-FASH-023",
    ratings: 4.4,
    numReviews: 12,
    isActive: true
  },
  {
    title: "Women Saree",
    description: "Traditional saree for festive occasions.",
    price: 2999,
    discountPrice: 2599,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
      publicIds: "demo/fashion/24"
    }],
    stock: 13,
    brand: "Sangria",
    sku: "BYZ-FASH-024",
    ratings: 4.5,
    numReviews: 15,
    isActive: true
  },
  {
    title: "Men Winter Sweater",
    description: "Warm knitted sweater for winter.",
    price: 1899,
    discountPrice: 1599,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800",
      publicIds: "demo/fashion/25"
    }],
    stock: 21,
    brand: "Peter England",
    sku: "BYZ-FASH-025",
    ratings: 4.2,
    numReviews: 14,
    isActive: true
  },
  {
    title: "Women Denim Jacket",
    description: "Trendy denim jacket for casual outfits.",
    price: 2499,
    discountPrice: 2099,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800",
      publicIds: "demo/fashion/26"
    }],
    stock: 14,
    brand: "ONLY",
    sku: "BYZ-FASH-026",
    ratings: 4.3,
    numReviews: 11,
    isActive: true
  },
  {
    title: "Men Sports T-Shirt",
    description: "Quick-dry sports t-shirt for training.",
    price: 899,
    discountPrice: 699,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
      publicIds: "demo/fashion/27"
    }],
    stock: 38,
    brand: "Adidas",
    sku: "BYZ-FASH-027",
    ratings: 4.2,
    numReviews: 16,
    isActive: true
  },
  {
    title: "Women Party Wear Dress",
    description: "Stylish party dress for special occasions.",
    price: 3499,
    discountPrice: 2999,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
      publicIds: "demo/fashion/28"
    }],
    stock: 11,
    brand: "Mango",
    sku: "BYZ-FASH-028",
    ratings: 4.6,
    numReviews: 13,
    isActive: true
  },
  {
    title: "Men Leather Belt",
    description: "Classic leather belt with a metal buckle.",
    price: 999,
    discountPrice: 799,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1624222247344-550fb8a2d6b8?w=800",
      publicIds: "demo/fashion/29"
    }],
    stock: 27,
    brand: "Woodland",
    sku: "BYZ-FASH-029",
    ratings: 4.1,
    numReviews: 10,
    isActive: true
  },
  {
    title: "Women Casual Sneakers",
    description: "Lightweight sneakers for everyday styling.",
    price: 1999,
    discountPrice: 1699,
    category: "6b12949b46bc670635874368",
    seller: sellerId,
    images: [{
      urls: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      publicIds: "demo/fashion/30"
    }],
    stock: 19,
    brand: "Skechers",
    sku: "BYZ-FASH-030",
    ratings: 4.4,
    numReviews: 17,
    isActive: true
  }
];

export default products;