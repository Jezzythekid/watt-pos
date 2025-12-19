export const users_collumns = [
    {
        name: 'Studentnumber',
        selector: row => row.student_number,
    },
    {
        name: 'Name',
        selector: row => row.name,
    },
    {
        name: 'Enabled',
        selector: row => row.enabled,
    },
    {
        name: '18+',
        selector: row => row.legal_age,
    },
    {
        name: 'Admin',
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