# Base image
FROM node

# Set the working directory
WORKDIR /backend

# Copy the current directory to the container
# COPY . /backend
COPY package*.json ./

# Install dependencies
RUN npm install
RUN npm install -g nodemon
RUN npm install mysql2
RUN npm install cors
RUN npm install bcrypt

# Run application using nodemon for live-updates on reload
CMD ["nodemon","App.js"]
