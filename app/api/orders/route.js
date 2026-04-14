import { NextResponse } from 'next/server';
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
);
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('orders')
      .select('id, userId, productId, quantity, total')
      .eq('userId', userId);
    if (error) {
      throw new Error(error.message);
    }
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function POST(request) {
  try {
    const { userId, productId, quantity } = await request.json();
    if (!userId || !productId || !quantity) {
      return NextResponse.json({ error: 'User ID, product ID, and quantity are required' }, { status: 400 });
    }
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId);
    if (userError) {
      throw new Error(userError.message);
    }
    if (!userData || userData.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    const { data: productData, error: productError } = await supabase
      .from('products')
      .select('id, price')
      .eq('id', productId);
    if (productError) {
      throw new Error(productError.message);
    }
    if (!productData || productData.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    const total = productData[0].price * quantity;
    const { data, error } = await supabase
      .from('orders')
      .insert([{ userId, productId, quantity, total }]);
    if (error) {
      throw new Error(error.message);
    }
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function PUT(request) {
  try {
    const { id, userId, productId, quantity } = await request.json();
    if (!id || !userId || !productId || !quantity) {
      return NextResponse.json({ error: 'ID, user ID, product ID, and quantity are required' }, { status: 400 });
    }
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .select('id')
      .eq('id', id);
    if (orderError) {
      throw new Error(orderError.message);
    }
    if (!orderData || orderData.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId);
    if (userError) {
      throw new Error(userError.message);
    }
    if (!userData || userData.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    const { data: productData, error: productError } = await supabase
      .from('products')
      .select('id, price')
      .eq('id', productId);
    if (productError) {
      throw new Error(productError.message);
    }
    if (!productData || productData.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    const total = productData[0].price * quantity;
    const { data, error } = await supabase
      .from('orders')
      .update([{ id, userId, productId, quantity, total }]);
    if (error) {
      throw new Error(error.message);
    }
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export async function DELETE(request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }
    const { data, error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);
    if (error) {
      throw new Error(error.message);
    }
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}