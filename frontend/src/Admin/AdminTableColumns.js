export const users_collumns = [
    {
        name: 'Studentnumber',
        key: 'student_number',
        selector: row => row.student_number,
    },
    {
        name: 'First Name',
        key: 'first_name',
        selector: row => row.first_name,
    },
    {
        name: 'Last Name',
        key: 'last_name',
        selector: row => row.last_name,
    },
    {
        name: 'Enabled',
        key: 'enabled',
        selector: row => row.enabled,
    },
    {
        name: '18+',
        key: 'legal_age',
        selector: row => row.legal_age,
    },
    {
        name: 'Admin',
        key: 'admin',
        selector: row => row.admin,
    }
];

export const purchases_collumns = [
    {
        name: 'Purchase ID',
        selector: row => row.purchase_id,
    },
    {
        name: 'Timestamp',
        selector: row => row.timestamp,
    },
    {
        name: 'Product',
        selector: row => row.product_name,
    },
    {
        name: 'Amount',
        selector: row => row.amount,
    },
    {
        name: 'Price',
        selector: row => row.price,
    },
    {
        name: 'Subtotal price',
        selector: row => row.subtotal_price,
    },
    {
        name: 'Total price',
        selector: row => row.total_price,
    },
];