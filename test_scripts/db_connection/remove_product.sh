#!/bin/bash
curl --header "Content-type: application/json" --data '{"product_id": 12}' http://localhost:3000/api/remove_product