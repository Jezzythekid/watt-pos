#!/bin/bash
curl --header "Content-type: application/json" --data '{"user_name": 123456, "total_price": 3.14}' http://localhost:3000/api/add_purchase