/*
 * This file contains the columns that are used by the datatables
 *  name = title of the column
 *  key = used by AdminTableEdit list generation
 *  read_only = used by AdminTableEdit to disable input fields
 *  selector = used by react-data-table-component to insert the data correctly
 */

export const users_collumns = [
    {
        name: 'Studentnumber',
        key: 'student_number',
        read_only: true,
        selector: row => row.student_number,
    },
    {
        name: 'First Name',
        key: 'first_name',
        read_only: false,
        selector: row => row.first_name,
    },
    {
        name: 'Last Name',
        key: 'last_name',
        read_only: false,
        selector: row => row.last_name,
    },
    {
        name: 'Enabled',
        key: 'enabled',
        read_only: false,
        selector: row => row.enabled,
    },
    {
        name: '18+',
        key: 'legal_age',
        read_only: false,
        selector: row => row.legal_age,
    },
    {
        name: 'Admin',
        key: 'admin',
        read_only: false,
        selector: row => row.admin,
    }
];

export const purchases_collumns = [
    {
        name: 'Purchase ID',
        selector: row => row.purchase_id,
    },
    {
        name: 'Student ID',
        selector: row => row.student_id,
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

export const products_columns = [
    {
        name: "Product ID",
        key: "id",
        read_only: true,
        selector: row => row.id,
    },
    {
        name: "Product",
        key: "name",
        read_only: false,
        selector: row => row.name,
    },
    {
        name: "Price",
        key: "price",
        read_only: false,
        selector: row => row.price,
    },
    {
        name: "Stock",
        key: "stock",
        read_only: false,
        selector: row => row.stock,
    },
    {
        name: "18+",
        key: "legal_age",
        read_only: false,
        selector: row => row.legal_age,
    },
    {
        name: "Category ID",
        key: "category_id",
        read_only: false,
        selector: row => row.category_id,
    },
    {
        name: "Enabled",
        key: "enabled",
        read_only: false,
        selector: row => row.enabled,
    }
];

export const overview_columns = [
    {
        name: "Student Number",
        selector: row => row.student_number,
    },
    {
        name: "Total spend",
        // TODO: delegate rounding to backend
        selector: row => Number(row.total).toFixed(2),
    }
];