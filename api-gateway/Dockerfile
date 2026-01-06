FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json & package-lock.json from src folder
COPY src/package*.json ./

# Install only production dependencies
RUN npm install

# Copy all source code from src
COPY src/ .

# Expose service port
EXPOSE 3000

# Start server
CMD ["node", "index.js"]
