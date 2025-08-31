import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { businessSlug, customerData, items, totalAmount } = data;

    // Find business by slug
    const business = await prisma.business.findUnique({
      where: { slug: businessSlug }
    });

    if (!business) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 });
    }

    // Create or find customer
    let customer = await prisma.customer.findFirst({
      where: {
        phone: customerData.phone
      }
    });

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: customerData.name,
          email: customerData.email,
          phone: customerData.phone,
          address: customerData.address
        }
      });
    }

    // Generate order number
    const orderNumber = `SO-${Date.now().toString().slice(-6)}`;

    // Create order with items
    const order = await prisma.order.create({
      data: {
        orderNumber,
        status: 'PENDING',
        totalAmount,
        notes: customerData.notes,
        customerId: customer.id,
        businessId: business.id,
        orderItems: {
          create: items.map((item: any) => ({
            quantity: item.quantity,
            price: item.price,
            productId: item.productId
          }))
        }
      },
      include: {
        customer: true,
        business: true,
        orderItems: {
          include: {
            product: true
          }
        }
      }
    });

    // Send notification email to business owner
    if (business.email) {
      // TODO: Implement email notification
      console.log('Sending order notification to:', business.email);
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      orderId: order.id
    });

  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    if (!businessId) {
      return NextResponse.json({ error: 'Business ID required' }, { status: 400 });
    }

    const orders = await prisma.order.findMany({
      where: {
        businessId
      },
      include: {
        customer: true,
        orderItems: {
          include: {
            product: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(orders);

  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}