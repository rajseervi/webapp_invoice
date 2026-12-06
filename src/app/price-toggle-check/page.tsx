"use client";
import React, { useState } from 'react';
import { Box, Button, Stack } from '@mui/material';
import ClassicInvoiceTemplate from '@/components/invoices/templates/ClassicInvoiceTemplate';

const mockInvoice = {
  invoiceNumber: 'INV-2026-001',
  date: new Date(),
  partyName: 'Sharma Traders',
  partyAddress: '12 MG Road, Indore, MP 452001',
  partyPhone: '9876543210',
  transportCharges: 250,
  roundOff: 0,
  notes: 'Delivery within 7 days.',
  items: [
    { name: 'Ceiling Fan 1200mm', quantity: 10, price: 1450, discount: 5, margin: 8, unitOfMeasurement: 'PCS' },
    { name: 'LED Bulb 9W', quantity: 50, price: 95, discount: 10, margin: 4, unitOfMeasurement: 'PCS' },
    { name: 'Extension Board 6A', quantity: 25, price: 320, discount: 0, margin: 0, unitOfMeasurement: 'PCS' }
  ]
} as any;

export default function PriceToggleCheckPage() {
  const [hidePrice, setHidePrice] = useState(false);
  const [showDiscount, setShowDiscount] = useState(true);

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 2 }}>
      <Stack direction="row" spacing={2} sx={{ px: 2, pb: 2 }}>
        <Button variant={hidePrice ? 'contained' : 'outlined'} onClick={() => setHidePrice(v => !v)}>
          Hide Price
        </Button>
        <Button variant={showDiscount ? 'contained' : 'outlined'} onClick={() => setShowDiscount(v => !v)}>
          Discount
        </Button>
      </Stack>
      <ClassicInvoiceTemplate
        invoice={mockInvoice}
        settings={{}}
        previewMode={true}
        copyLabel="Original for Recipient"
        hidePrice={hidePrice}
        showDiscountColumn={showDiscount}
      />
    </Box>
  );
}
