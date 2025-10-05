FROM node
WORKDIR /backend
COPY ./backend/package.json /backend
RUN npm install
COPY ./backend /backend
CMD ["node","App.js"]
