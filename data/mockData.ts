// sellers.ts

export interface Product {
  name: string;
  image: string;
  price: string;
  stock: string;
  location: string;
}

export interface Seller {
  id: number;
  referenceNo: string;
  name: string;
  address: string;
  gstPan: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  notes?: string;
  products: Product[];
}

export const sellers: Seller[] = [
  {
    id: 1,
    referenceNo: 'REF-2024-001',
    name: 'Rajesh Kumar',
    address: '123, MG Road, Bangalore, Karnataka - 560001',
    gstPan: 'ABCDE1234F',
    status: 'Pending',
    products: [
      {
        name: 'Wireless Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        price: '2999',
        stock: '50',
        location: 'Bangalore'
      },
      {
        name: 'Smart Watch',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        price: '5999',
        stock: '30',
        location: 'Bangalore'
      }
    ]
  },
  {
    id: 2,
    referenceNo: 'REF-2024-002',
    name: 'Priya Sharma',
    address: '456, Park Street, Kolkata, West Bengal - 700016',
    gstPan: 'FGHIJ5678K',
    status: 'Pending',
    products: [
      {
        name: 'Cotton T-Shirt',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        price: '499',
        stock: '100',
        location: 'Kolkata'
      }
    ]
  },
  {
    id: 3,
    referenceNo: 'REF-2024-003',
    name: 'Amit Patel',
    address: '789, Nehru Place, New Delhi - 110019',
    gstPan: 'KLMNO9012P',
    status: 'Approved',
    products: [
      {
        name: 'Laptop Stand',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
        price: '1299',
        stock: '75',
        location: 'Delhi'
      },
      {
        name: 'Wireless Mouse',
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
        price: '799',
        stock: '120',
        location: 'Delhi'
      }
    ]
  },
  {
    id: 4,
    referenceNo: 'REF-2024-004',
    name: 'Sneha Reddy',
    address: '321, Banjara Hills, Hyderabad, Telangana - 500034',
    gstPan: 'QRSTU3456V',
    status: 'Pending',
    products: [
      {
        name: 'Yoga Mat',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
        price: '899',
        stock: '60',
        location: 'Hyderabad'
      }
    ]
  },
  {
    id: 5,
    referenceNo: 'REF-2024-005',
    name: 'Vikram Singh',
    address: '654, Marine Drive, Mumbai, Maharashtra - 400002',
    gstPan: 'WXYZ7890A',
    status: 'Rejected',
    notes: 'Incomplete documentation provided',
    products: []
  },
  {
    id: 6,
    referenceNo: 'REF-2024-006',
    name: 'Meera Iyer',
    address: '987, Anna Salai, Chennai, Tamil Nadu - 600002',
    gstPan: 'BCDEF2345G',
    status: 'Pending',
    products: [
      {
        name: 'Coffee Maker',
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
        price: '3499',
        stock: '40',
        location: 'Chennai'
      },
      {
        name: 'Water Bottle',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
        price: '299',
        stock: '200',
        location: 'Chennai'
      }
    ]
  },
  {
    id: 7,
    referenceNo: 'REF-2024-007',
    name: 'Arjun Mehta',
    address: '147, CG Road, Ahmedabad, Gujarat - 380009',
    gstPan: 'HIJKL6789M',
    status: 'Approved',
    products: [
      {
        name: 'Running Shoes',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        price: '2499',
        stock: '80',
        location: 'Ahmedabad'
      }
    ]
  },
  {
    id: 8,
    referenceNo: 'REF-2024-008',
    name: 'Kavita Nair',
    address: '258, MG Road, Kochi, Kerala - 682016',
    gstPan: 'NOPQR1234S',
    status: 'Pending',
    products: [
      {
        name: 'Desk Lamp',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
        price: '1199',
        stock: '55',
        location: 'Kochi'
      }
    ]
  },
  {
    id: 9,
    referenceNo: 'REF-2024-009',
    name: 'Rohit Verma',
    address: '369, Civil Lines, Jaipur, Rajasthan - 302006',
    gstPan: 'STUVW5678X',
    status: 'Pending',
    products: [
      {
        name: 'Wall Clock',
        image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400',
        price: '699',
        stock: '90',
        location: 'Jaipur'
      },
      {
        name: 'Photo Frame',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400',
        price: '399',
        stock: '150',
        location: 'Jaipur'
      }
    ]
  },
  {
    id: 10,
    referenceNo: 'REF-2024-010',
    name: 'Deepa Gupta',
    address: '741, Hazratganj, Lucknow, Uttar Pradesh - 226001',
    gstPan: 'YZABC9012D',
    status: 'Approved',
    products: [
      {
        name: 'Backpack',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        price: '1599',
        stock: '70',
        location: 'Lucknow'
      }
    ]
  },
  {
    id: 11,
    referenceNo: 'REF-2024-011',
    name: 'Suresh Rao',
    address: '852, Residency Road, Pune, Maharashtra - 411001',
    gstPan: 'EFGHI3456J',
    status: 'Pending',
    products: [
      {
        name: 'Gaming Keyboard',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
        price: '3999',
        stock: '45',
        location: 'Pune'
      }
    ]
  },
  {
    id: 12,
    referenceNo: 'REF-2024-012',
    name: 'Anita Desai',
    address: '963, Sector 17, Chandigarh - 160017',
    gstPan: 'KLMNO7890P',
    status: 'Pending',
    products: [
      {
        name: 'Bluetooth Speaker',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        price: '2199',
        stock: '65',
        location: 'Chandigarh'
      }
    ]
  }
];
