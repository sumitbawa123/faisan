// src/services/emailService.js
import emailjs from "emailjs-com";

// Replace these with your EmailJS credentials
const SERVICE_ID = "service_l7airfv";     
const TEMPLATE_ID = "template_ud94ivj";   
const PUBLIC_KEY  = "dn_gNU9g7eWxAsWmq"; 

export function sendOrderEmail(order) {
  // ✅ Format product details safely with correct keys
  console.log("Order Items Debug:", order.items);

const productDetails = order.items
  .map((it, i) => {
    console.log(
      `Item ${i + 1}:`,
      "Title:", it.title,
      "Size:", it.selectedSize,
      "Color:", it.selectedColor,
      "Qty:", it.qty || it.quantity,
      "Price:", it.price
    );
    return `${i + 1}. ${it.title} (Size: ${it.selectedSize || "Not selected"}, Color: ${
      it.selectedColor || "Not selected"
    }) × ${it.qty || it.quantity || 1} = ₹${it.price * (it.qty || it.quantity || 1)}`;
  })
  .join("\n");

console.log("Formatted Product Details:\n", productDetails);


  const templateParams = {
    to_name: "Store Owner",
    customer_name: order.customer.name,
    customer_email: order.customer.email,
    customer_phone: order.customer.phone,
    customer_address: `${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}`,
    payment_id: order.paymentId,
    total: order.total,
    product_details: productDetails,  // ✅ includes size + color now
    date: order.date,
    reply_to: order.customer.email || "",
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
}
