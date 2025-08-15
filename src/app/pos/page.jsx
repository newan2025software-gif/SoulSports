'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, ShoppingCart, User, CreditCard, Printer, Settings } from 'lucide-react';

export default function POSPage() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isOffline, setIsOffline] = useState(false);
  const [totals, setTotals] = useState({
    subTotal: 0,
    discountTotal: 0,
    taxTotal: 0,
    grandTotal: 0,
  });

  // Calculate totals whenever cart changes
  useEffect(() => {
    const subTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discountTotal = cart.reduce((sum, item) => sum + item.discount, 0);
    const taxTotal = cart.reduce((sum, item) => {
      const itemTotal = (item.price * item.qty) - item.discount;
      return sum + (item.taxInclusive ? 0 : itemTotal * item.taxRate);
    }, 0);
    const grandTotal = subTotal - discountTotal + taxTotal;

    setTotals({ subTotal, discountTotal, taxTotal, grandTotal });
  }, [cart]);

  // Check online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addToCart = useCallback((product) => {
    const existingItem = cart.find(item => 
      item.productId === product._id && item.variantId === product.variantId
    );

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === existingItem.id
          ? { ...item, qty: item.qty + 1, lineTotal: (item.qty + 1) * item.price }
          : item
      ));
    } else {
      // Assuming a default tax rate and non-inclusive for now.
      // In a real app, you'd fetch tax class details or include them in the product API.
      const taxRate = product.taxClassId?.rate || 0.15; 
      const taxInclusive = product.taxClassId?.inclusive || false;

      const newItem = {
        id: `${product._id}-${product.variantId || 'default'}-${Date.now()}`,
        productId: product._id,
        variantId: product.variantId, // Will be undefined if no variants
        name: product.name,
        sku: product.sku,
        price: product.price,
        qty: 1,
        discount: 0,
        taxRate: taxRate,
        taxInclusive: taxInclusive,
        lineTotal: product.price,
      };
      setCart([...cart, newItem]);
    }
  }, [cart]);

  const removeFromCart = useCallback((itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  }, [cart]);

  const updateQuantity = useCallback((itemId, qty) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart(cart.map(item =>
      item.id === itemId
        ? { ...item, qty, lineTotal: qty * item.price }
        : item
    ));
  }, [cart, removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    setCustomer(null);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
    }).format(amount);
  };

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams({
          query: searchQuery,
          status: 'active', // Only fetch active products for POS
        }).toString();
        const response = await fetch(`/api/products?${params}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error('Failed to fetch products for POS:', error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [searchQuery]);

  const filteredProducts = products;

  const handlePayment = async () => {
    if (cart.length === 0) return;

    const saleData = {
      storeId: '652a77777777777777777777', // TODO: Replace with actual store ID
      terminalId: '652b88888888888888888888', // TODO: Replace with actual terminal ID
      userId: '507f1f77bcf86cd799439011', // TODO: Get from session
      customerId: customer?._id,
      items: cart.map(item => ({
        productId: item.productId,
        variantId: item.variantId,
        name: item.name,
        sku: item.sku,
        barcode: item.barcode,
        qty: item.qty,
        price: item.price,
        discount: item.discount,
        taxRate: item.taxRate,
        taxInclusive: item.taxInclusive,
        lineTotal: item.lineTotal,
      })),
      payments: [{
        method: 'cash', // TODO: Implement payment method selection
        amount: totals.grandTotal,
        change: 0, // Assuming exact payment for now
      }],
      notes: '', // TODO: Add notes functionality
      offlineId: isOffline ? `offline-${Date.now()}` : undefined, // Generate offline ID if offline
    };

    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(isOffline && saleData.offlineId && { 'idempotency-key': saleData.offlineId }),
        },
        body: JSON.stringify(saleData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Sale completed:', result.sale);
      alert('Sale completed successfully!');
      clearCart();
    } catch (error) {
      console.error('Sale failed:', error);
      alert(`Sale failed: ${error.message}`);
    }
  };

  return (
    <div className="pos-grid">
      {/* Offline Banner */}
      {isOffline && (
        <div className="offline-banner col-span-2">
          <div className="flex items-center justify-center">
            <span>⚠️ Working Offline - Sales will sync when connection is restored</span>
          </div>
        </div>
      )}

      {/* Main POS Area */}
      <div className="pos-main bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">SoulSport POS</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Terminal 1</span>
              <button className="p-2 hover:bg-gray-100 rounded">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-white border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products by name or scan barcode..."
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 p-4 overflow-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <button
                key={product._id}
                onClick={() => addToCart(product)}
                className="touch-button bg-white p-4 rounded-lg border hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                <div className="font-medium text-sm mb-1">{product.name}</div>
                <div className="text-xs text-gray-500 mb-2">{product.sku}</div>
                <div className="font-bold text-blue-600">{formatCurrency(product.price)}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="bg-white border-t p-4">
          <div className="flex flex-wrap gap-4 text-xs">
            <span><span className="keyboard-shortcut">F1</span> Payment</span>
            <span><span className="keyboard-shortcut">F2</span> Discount</span>
            <span><span className="keyboard-shortcut">F4</span> Hold</span>
            <span><span className="keyboard-shortcut">F8</span> Print</span>
            <span><span className="keyboard-shortcut">Esc</span> Clear</span>
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="pos-cart bg-white border-l">
        {/* Cart Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold flex items-center">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart ({cart.length})
            </h2>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Customer */}
        <div className="p-4 border-b">
          <button className="w-full flex items-center justify-between p-2 border rounded hover:bg-gray-50">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              <span className="text-sm">
                {customer ? customer.name : 'Walk-in Customer'}
              </span>
            </div>
            <span className="text-xs text-gray-500">Change</span>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-auto">
          {cart.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <ShoppingCart className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p>Cart is empty</p>
              <p className="text-xs">Scan or search for products to add</p>
            </div>
          ) : (
            <div className="p-4 space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="bg-gray-50 p-3 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.sku}</div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.qty - 1)}
                        className="w-6 h-6 rounded border flex items-center justify-center text-xs hover:bg-gray-200"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium">{item.qty}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        className="w-6 h-6 rounded border flex items-center justify-center text-xs hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-sm font-medium">
                      {formatCurrency(item.lineTotal)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Totals */}
        {cart.length > 0 && (
          <div className="border-t p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>{formatCurrency(totals.subTotal)}</span>
            </div>
            {totals.discountTotal > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount:</span>
                <span>-{formatCurrency(totals.discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span>VAT (15%):</span>
              <span>{formatCurrency(totals.taxTotal)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>{formatCurrency(totals.grandTotal)}</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="p-4 border-t space-y-2">
          <button
            disabled={cart.length === 0}
            onClick={handlePayment}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Payment ({formatCurrency(totals.grandTotal)})
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              disabled={cart.length === 0}
              className="py-2 px-4 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
            >
              Hold Sale
            </button>
            <button
              disabled={cart.length === 0}
              className="py-2 px-4 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm flex items-center justify-center"
            >
              <Printer className="h-3 w-3 mr-1" />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
