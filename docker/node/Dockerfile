# docker/node/Dockerfile
# Utilisation d'une image de base Node.js
FROM node:22

# Définition du répertoire de travail dans le conteneur
WORKDIR /app

# Copie des fichiers package.json et package-lock.json
COPY package*.json ./

# Installation des dépendances
RUN npm install

# Copie du reste des fichiers de l'application
COPY . .

# Construction de l'application React
RUN npm run build

# Exposition du port sur lequel l'application va tourner
EXPOSE 5173

# Commande pour démarrer l'application
CMD ["npm", "run", "dev"]
