#!/bin/bash
curl --header "Content-type: application/json" --data '{"student_number": "654321"}' http://localhost:3000/api/remove_user