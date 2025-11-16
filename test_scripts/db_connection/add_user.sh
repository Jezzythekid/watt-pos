#!/bin/bash
curl --header "Content-type: application/json" --data '{"username": "username", "password": "password"}' http://localhost:3000/api/add_user