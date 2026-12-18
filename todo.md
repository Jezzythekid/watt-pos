# MoSCoW Prioritization

Below a MoSCoW can be found, this shows the current progress of this project, I'll try to keep it updated as best I can.

## Must

Features that make up the basic functionality:

- [x] Users must be able to log in
- [x] Users must be able to view products
- [x] Users must be able to see if products are in stock
- [x] Users must be able to purchase products
- [x] Users under 18 must not be able to purchase 18+ products
- [x] Products must be displayed categorized
- [x] Product stock must be updated after each purchase
- [x] Admins must be able to log in
- [x] Only Admins can access the admin page
- [x] Admins must be able to
    - [x] add users
    - [x] edit users
    - [x] remove users
- [x] Admins must be able to
    - [x] add products
    - [x] edit products
    - [x] remove products
- [x] Admins must be able to
    - [x] add categories
    - [x] edit categories
    - [x] remove categories
- [x] Admins must be able to generate collection rounds
- [x] Login credentials must be stored securely (hash + salt)
- [ ] Add athorization in API

## Should

Features enhance the experience and is somewhat expected: 

- [ ] Users and admins should be able to log in with NFC
- [ ] Users should be able to see their recent purchases
- [ ] Users should be able to see their current balance
- [ ] Products should have images
- [ ] Admins should be able to import members in bulk (.csv)
- [ ] Admins should be able to import/export products in bulk (.csv)

## Could

Features that would exceed expectations: 

- [ ] Products in admin screen should be categorized
- [ ] Admins could set a maximum budget per member
- [ ] The POS could be connected to Conscribo

## Won’t

Features that are not expected nor needed:

- Users will not be able to pay directly
- The POS will not be connected to the internet
