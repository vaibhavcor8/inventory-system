# Step 1: Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: Production stage (Nginx)
FROM nginx:stable-alpine
# 🟢 वापस /app/build कर दिया क्योंकि react-scripts यही फोल्डर बनाता है
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]