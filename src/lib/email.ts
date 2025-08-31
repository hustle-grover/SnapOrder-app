import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

export interface OrderNotificationData {
  businessEmail: string;
  businessName: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress?: string;
  items: Array<{
    title: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  notes?: string;
}

export async function sendOrderNotification(data: OrderNotificationData) {
  try {
    const itemsList = data.items
      .map(item => `• ${item.title} (Qty: ${item.quantity}) - ₹${item.price * item.quantity}`)
      .join('\n');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Order - ${data.orderNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #4f46e5; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 20px; border-radius: 0 0 8px 8px; }
            .order-details { background: white; padding: 15px; border-radius: 8px; margin: 15px 0; }
            .total { font-size: 1.2em; font-weight: bold; color: #4f46e5; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🛒 New Order Received</h1>
              <p>Order #${data.orderNumber}</p>
            </div>
            <div class="content">
              <h2>Order Details</h2>
              <div class="order-details">
                <h3>Customer Information:</h3>
                <p><strong>Name:</strong> ${data.customerName}</p>
                <p><strong>Phone:</strong> ${data.customerPhone}</p>
                ${data.customerEmail ? `<p><strong>Email:</strong> ${data.customerEmail}</p>` : ''}
                ${data.customerAddress ? `<p><strong>Address:</strong> ${data.customerAddress}</p>` : ''}
                
                <h3>Ordered Items:</h3>
                <pre>${itemsList}</pre>
                
                <p class="total">Total Amount: ₹${data.totalAmount}</p>
                
                ${data.notes ? `<h3>Special Instructions:</h3><p>${data.notes}</p>` : ''}
              </div>
              
              <p>Please contact the customer to confirm the order and arrange delivery.</p>
              
              <hr>
              <p><small>This order was placed through your SnapOrder storefront.</small></p>
            </div>
          </div>
        </body>
      </html>
    `;

    const textContent = `
New Order Received - ${data.orderNumber}

Customer Information:
Name: ${data.customerName}
Phone: ${data.customerPhone}
${data.customerEmail ? `Email: ${data.customerEmail}` : ''}
${data.customerAddress ? `Address: ${data.customerAddress}` : ''}

Ordered Items:
${itemsList}

Total Amount: ₹${data.totalAmount}

${data.notes ? `Special Instructions: ${data.notes}` : ''}

Please contact the customer to confirm the order and arrange delivery.

This order was placed through your SnapOrder storefront.
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: data.businessEmail,
      subject: `New Order #${data.orderNumber} - ${data.businessName}`,
      text: textContent,
      html: htmlContent,
    });

    console.log('Order notification sent successfully');
    return { success: true };

  } catch (error) {
    console.error('Failed to send order notification:', error);
    return { success: false, error };
  }
}