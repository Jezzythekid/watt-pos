# Use the latest LTS version of Node.js
FROM node:18-alpine
 
# Set the working directory inside the container
WORKDIR /app
 
# Copy package.json and package-lock.json
COPY package*.json ./
 
# Install dependencies
#  axios for making HTTP requests
RUN npm install axios 

#  react-router-dom for routing
RUN npm install react-router-dom

#  for tables (uses styled-components)
RUN npm install react-data-table-component styled-components

# for generating .csv files 
RUN npm install react-csv

RUN npm install
 
# Expose the port your app runs on
EXPOSE 3000
 
# Define the command to run your app
CMD ["npm", "start"]