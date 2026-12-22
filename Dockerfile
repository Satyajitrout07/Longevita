FROM node:22-alpine AS frontend-build

# Set the working directory to /app
WORKDIR /app

# Copy the package.json and package-lock.json for dependency installation
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY app/ ./app/
COPY public/ ./public/
COPY components/ ./components/
COPY next.config.js ./

# Copy the .env.docker/example file to .env.local
COPY .env.docker .env.local

# Expose port 3000 for the Node.js application
EXPOSE 3000

# Define the default command to run the application in development mode
CMD ["npm","run","dev","--","--host","0.0.0.0"]