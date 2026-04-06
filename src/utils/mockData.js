// ──── Mock data generator ────
export const mockProperties = [
  {
    id: 'PROP-001',
    title: 'Sharma Residence',
    address: '12, MG Road, Bengaluru, Karnataka - 560001',
    area: '2400 sq.ft',
    type: 'Residential',
    status: 'Verified',
    owner: 'Rajesh Sharma',
    ownerAadhaar: '****-****-1234',
    price: '₹ 1,20,00,000',
    lat: 12.9716,
    lng: 77.5946,
    blockchainHash: '0x7a3f...d9e2',
    registrationDate: '2024-01-15',
    documents: 3,
    transactions: 2,
    image: null,
  },
  {
    id: 'PROP-002',
    title: 'Patel Commercial Complex',
    address: '45, SG Highway, Ahmedabad, Gujarat - 380015',
    area: '5800 sq.ft',
    type: 'Commercial',
    status: 'Pending',
    owner: 'Meena Patel',
    ownerAadhaar: '****-****-5678',
    price: '₹ 3,50,00,000',
    lat: 23.0225,
    lng: 72.5714,
    blockchainHash: '0x8b4c...e1f3',
    registrationDate: '2024-02-20',
    documents: 5,
    transactions: 1,
    image: null,
  },
  {
    id: 'PROP-003',
    title: 'Verma Agricultural Land',
    address: 'Khasra No. 234, Village Rampur, UP - 201301',
    area: '12 acres',
    type: 'Agricultural',
    status: 'Verified',
    owner: 'Suresh Verma',
    ownerAadhaar: '****-****-9012',
    price: '₹ 85,00,000',
    lat: 28.6139,
    lng: 77.2090,
    blockchainHash: '0x5c9d...f2g4',
    registrationDate: '2023-11-05',
    documents: 2,
    transactions: 0,
    image: null,
  },
  {
    id: 'PROP-004',
    title: 'Kumar Industrial Plot',
    address: 'Plot-7, MIDC Area, Pune, Maharashtra - 411019',
    area: '8200 sq.ft',
    type: 'Industrial',
    status: 'Disputed',
    owner: 'Anjali Kumar',
    ownerAadhaar: '****-****-3456',
    price: '₹ 2,10,00,000',
    lat: 18.5204,
    lng: 73.8567,
    blockchainHash: '0x2e7a...h5j6',
    registrationDate: '2023-08-12',
    documents: 4,
    transactions: 3,
    image: null,
  },
];

export const mockTransactions = [
  { id: 'TXN-001', propertyId: 'PROP-001', type: 'Transfer', from: 'Arun Nair', to: 'Rajesh Sharma', date: '2024-01-15', amount: '₹ 1,20,00,000', txHash: '0xabc...123', status: 'Confirmed' },
  { id: 'TXN-002', propertyId: 'PROP-002', type: 'Registration', from: 'Government', to: 'Meena Patel', date: '2024-02-20', amount: '₹ 3,50,00,000', txHash: '0xdef...456', status: 'Pending' },
  { id: 'TXN-003', propertyId: 'PROP-003', type: 'Transfer', from: 'Ram Verma', to: 'Suresh Verma', date: '2023-11-05', amount: '₹ 85,00,000', txHash: '0xghi...789', status: 'Confirmed' },
  { id: 'TXN-004', propertyId: 'PROP-004', type: 'Transfer', from: 'Raj Kumar', to: 'Anjali Kumar', date: '2023-08-12', amount: '₹ 2,10,00,000', txHash: '0xjkl...012', status: 'Failed' },
];

export const mockNotifications = [
  { id: 1, title: 'Property Verified', message: 'PROP-001 has been verified by the registrar.', time: '2 min ago', read: false, type: 'success' },
  { id: 2, title: 'Transfer Initiated', message: 'Ownership transfer for PROP-002 is pending approval.', time: '1 hr ago', read: false, type: 'info' },
  { id: 3, title: 'Document Required', message: 'Please upload NOC for PROP-003 verification.', time: '3 hrs ago', read: true, type: 'warning' },
  { id: 4, title: 'Fraud Alert', message: 'Suspicious activity detected on PROP-004.', time: '1 day ago', read: true, type: 'danger' },
];

export const mockFraudAlerts = [
  { id: 'FA-001', propertyId: 'PROP-004', type: 'Duplicate Registration', severity: 'High', status: 'Under Review', reportedAt: '2024-03-01', description: 'Multiple registration attempts detected for this property within 24 hours.' },
  { id: 'FA-002', propertyId: 'PROP-002', type: 'Document Mismatch', severity: 'Medium', status: 'Investigating', reportedAt: '2024-02-28', description: 'Uploaded documents do not match verified government records.' },
  { id: 'FA-003', propertyId: 'PROP-001', type: 'Unusual Transfer', severity: 'Low', status: 'Resolved', reportedAt: '2024-02-20', description: 'Transfer initiated without standard waiting period.' },
];

export const mockStats = {
  totalProperties: 12847,
  verifiedProperties: 10203,
  pendingApprovals: 234,
  totalTransactions: 45678,
  fraudAlerts: 12,
  citizens: 89432,
};

export const mockOwnershipTimeline = [
  { event: 'Initial Registration', owner: 'Ram Verma', date: '2010-06-15', txHash: '0x111...aaa', type: 'registration' },
  { event: 'Ownership Transfer', owner: 'Mohan Verma', date: '2015-03-20', txHash: '0x222...bbb', type: 'transfer' },
  { event: 'Ownership Transfer', owner: 'Suresh Verma', date: '2023-11-05', txHash: '0x333...ccc', type: 'transfer' },
];
