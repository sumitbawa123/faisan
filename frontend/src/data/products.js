const products = [
  {
    id: "p1",
    title: "Classic T-Shirt",
    price: 799,
    images: [
      "https://interwove.in/cdn/shop/products/bamboo-classic-v-neck-t-shirt-428624.jpg?v=1746968493",
      "https://amazinglifepro.in/wp-content/uploads/2024/09/oversized-unisex-tee.jpg",
      "https://www.sunspel.com/cdn/shop/articles/Journal-Header-Classic-tshirt.jpg?v=1714729067"
    ],
    description: "Premium cotton T-shirt, soft and breathable.",
    delivery: "Delivery in 5-7 days",
    specifications: [
      "Material: 100% Cotton",
      "Fit: Regular",
      "Neck: Round Neck",
      "Sleeves: Half Sleeves"
    ],
    colors: [
      {
        name: "Blue",
        hex: "#1E90FF",
        images: [
          "https://interwove.in/cdn/shop/products/bamboo-classic-v-neck-t-shirt-428624.jpg?v=1746968493"
        ]
      },
      {
        name: "Black",
        hex: "#000000",
        images: [
          "https://amazinglifepro.in/wp-content/uploads/2024/09/oversized-unisex-tee.jpg"
        ]
      },
      {
        name: "White",
        hex: "#FFFFFF",
        images: [
          "https://www.sunspel.com/cdn/shop/articles/Journal-Header-Classic-tshirt.jpg?v=1714729067"
        ]
      }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    reviews: [
      {
        rating: 5,
        text: "Very comfortable and fits perfectly!",
        user: "Ravi Sharma",
        date: "2025-09-01"
      },
      {
        rating: 4,
        text: "Good quality but little loose for me.",
        user: "Neha Gupta",
        date: "2025-09-03"
      }
    ]
  },
  {
    id: "p2",
    title: "Casual Hoodie",
    price: 1499,
    images: [
      "https://image.made-in-china.com/202f0j00FPekVqtGnyoL/Custom-Logo-Heavy-Oversized-Hoodie-No-Strings-Hip-Hop-Blank-Men-Cotton-100-Pullover-Casual-Loose-Hoodies.webp",
      "https://shop.rfef.es/cdn/shop/products/24SD0009_Z1.jpg?v=1710411568&width=2048",
      "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/DECEMBER/2/xJYrSrlV_be6880111fd64f0c8aadaaccb5fba0c0.jpg"
    ],
    description: "Warm and cozy fleece hoodie with adjustable hood.",
    delivery: "Delivery in 7 days",
    specifications: [
      "Material: Cotton Blend",
      "Fit: Regular",
      "Pockets: Kangaroo Pocket",
      "Sleeves: Full Sleeves"
    ],
    colors: [
      {
        name: "Grey",
        hex: "#808080",
        images: [
          "https://image.made-in-china.com/202f0j00FPekVqtGnyoL/Custom-Logo-Heavy-Oversized-Hoodie-No-Strings-Hip-Hop-Blank-Men-Cotton-100-Pullover-Casual-Loose-Hoodies.webp"
        ]
      },
      {
        name: "Red",
        hex: "#FF0000",
        images: [
          "https://shop.rfef.es/cdn/shop/products/24SD0009_Z1.jpg?v=1710411568&width=2048"
        ]
      },
      {
        name: "Navy",
        hex: "#000080",
        images: [
          "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/DECEMBER/2/xJYrSrlV_be6880111fd64f0c8aadaaccb5fba0c0.jpg"
        ]
      }
    ],
    sizes: ["M", "L", "XL"],
    reviews: [
      {
        rating: 5,
        text: "Perfect winter wear, very soft fabric.",
        user: "Ankit Verma",
        date: "2025-09-08"
      },
      {
        rating: 4,
        text: "Color is nice, but sleeves are a bit long.",
        user: "Pooja Singh",
        date: "2025-09-09"
      }
    ]
  },
  {
    id: "p3",
    title: "Denim Jeans",
    price: 1999,
    images: [
      "https://jimmyluxury.in/cdn/shop/files/IMG_7020.jpg?v=1749016690",
      "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/21679342/2025/4/29/dd40e8da-bb90-4fbd-9f49-971d525517c11745926671836-Bene-Kleed-Pure-Cotton-Mid-Rise-Relaxed-Fit-Denim-Jeans-3641-1.jpg",
      "https://metalhawk.in/cdn/shop/products/MHMJN13537_3_1445x.jpg?v=1661461291"
    ],
    description: "Stylish slim-fit denim jeans, perfect for casual wear.",
    delivery: "Delivery in 6-8 days",
    specifications: [
      "Material: 98% Cotton, 2% Elastane",
      "Fit: Slim Fit",
      "Length: Full Length",
      "Closure: Button & Zip"
    ],
    colors: [
      {
        name: "Blue Denim",
        hex: "#1E3A8A",
        images: [
          "https://jimmyluxury.in/cdn/shop/files/IMG_7020.jpg?v=1749016690"
        ]
      },
      {
        name: "Black Denim",
        hex: "#000000",
        images: [
          "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/21679342/2025/4/29/dd40e8da-bb90-4fbd-9f49-971d525517c11745926671836-Bene-Kleed-Pure-Cotton-Mid-Rise-Relaxed-Fit-Denim-Jeans-3641-1.jpg"
        ]
      },
      {
        name: "Grey Denim",
        hex: "#4B5563",
        images: [
          "https://metalhawk.in/cdn/shop/products/MHMJN13537_3_1445x.jpg?v=1661461291"
        ]
      }
    ],
    sizes: ["30", "32", "34", "36", "38"],
    reviews: [
      {
        rating: 5,
        text: "Perfect fit and very comfortable!",
        user: "Rohit Kumar",
        date: "2025-09-10"
      },
      {
        rating: 4,
        text: "Good quality, but color fades a little.",
        user: "Simran Kaur",
        date: "2025-09-11"
      }
    ]
  }
];

export default products;
