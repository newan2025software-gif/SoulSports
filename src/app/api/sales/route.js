const { NextResponse } = require('next/server');
const dbConnect = require('../../../lib/db');
const Sale = require('../../../models/Sale');
const Product = require('../../../models/Product');
const { CreateSaleRequest } = require('../../../lib/schemas');

async function POST(request) {
  try {
    await dbConnect();
    
    const body = await request.json();
    const idempotencyKey = request.headers.get('idempotency-key');
    
    // Validate request body
    const validatedData = CreateSaleRequest.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validatedData.error.flatten() },
        { status: 400 }
      );
    }

    // Check for existing sale with same idempotency key
    if (idempotencyKey) {
      const existingSale = await Sale.findOne({ offlineId: idempotencyKey });
      if (existingSale) {
        return NextResponse.json({ sale: existingSale }, { status: 200 });
      }
    }

    const { storeId, terminalId, customerId, items, payments, notes, offlineId } = validatedData.data;

    // Calculate totals
    let subTotal = 0;
    let discountTotal = 0;
    let taxTotal = 0;

    for (const item of items) {
      const itemSubtotal = item.price * item.qty;
      subTotal += itemSubtotal;
      discountTotal += item.discount;
      
      if (!item.taxInclusive) {
        const taxableAmount = itemSubtotal - item.discount;
        taxTotal += taxableAmount * item.taxRate;
      }
    }

    const grandTotal = subTotal - discountTotal + taxTotal;

    // Generate receipt number
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const lastSale = await Sale.findOne({ storeId }).sort({ seq: -1 });
    const seq = (lastSale?.seq || 0) + 1;
    const receiptNo = `${dateStr}-${seq.toString().padStart(4, '0')}`;

    // Create sale
    const sale = await Sale.create({
      storeId,
      terminalId,
      userId: '507f1f77bcf86cd799439011', // TODO: Get from session
      customerId,
      status: 'completed',
      items,
      totals: {
        subTotal,
        discountTotal,
        taxTotal,
        grandTotal,
      },
      payments,
      seq,
      receiptNo,
      notes,
      offlineId,
    });

    // TODO: Update stock levels in a transaction
    // TODO: Queue receipt email/SMS job
    // TODO: Update loyalty points

    return NextResponse.json({ sale }, { status: 201 });
  } catch (error) {
    console.error('Sale creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    const query = {};
    if (storeId) query.storeId = storeId;
    if (from || to) {
      query.createdAt = {};
      if (from) query.createdAt.$gte = new Date(from);
      if (to) query.createdAt.$lte = new Date(to);
    }

    const sales = await Sale.find(query)
      .populate('customerId', 'name email')
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Sale.countDocuments(query);

    return NextResponse.json({
      sales,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Sales fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

module.exports = { POST, GET };
