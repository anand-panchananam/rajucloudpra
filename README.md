# RajuCloudIconHub - Node.js Docker Sample

## Run locally
```bash
npm install
npm start
```
Open: http://localhost:8080/

## Build the Docker image
```bash
docker build -t nodeimage .
```

## Run the container
```bash
docker run -d --name rajucloud-nodejs -p 8080:8080 nodeimage
```

Open:
- http://localhost:8080/
- http://localhost:8080/api/health
- http://localhost:8080/api/courses

## Useful Docker commands
```bash
docker ps
docker logs rajucloud-nodejs
docker stop rajucloud-nodejs
docker rm rajucloud-nodejs
```
