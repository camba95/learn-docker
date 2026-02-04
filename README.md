# learn-docker

## Commands

- Build image.
```
docker build -t learn-docker-image .
```
- Run container.
```
docker run -p 3000:3000 -d --name node-app learn-docker-image
```
- Run container with volume: user volumes for development process.
  - `-v $(pwd):/app:ro`: `:ro`: is for read only.
  - `-v /app/node_modules`: prevents `node_modules` from being copied.
```
docker run -v $(pwd):/app:ro -v /app/node_modules -p 3000:3000 -d --name node-app learn-docker
```
