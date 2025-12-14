FROM node:18-alpine

# Installer les dépendances pour compiler bcrypt
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Copier les fichiers package
COPY package*.json ./

# Supprimer node_modules s'il existe et réinstaller proprement
RUN rm -rf node_modules && \
    npm cache clean --force && \
    npm install --build-from-source

# Copier le reste des fichiers
COPY . .

EXPOSE 3000

CMD ["npm", "start"]
