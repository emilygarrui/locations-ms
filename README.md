# Locations Microservice

Locations microservice for the Renting Platform. Manages rental branches/locations information.

## Description

This microservice handles all location-related operations for the renting platform, including:
- Creating new rental locations/branches
- Managing location details (name and address)
- Retrieving location information
- Updating location data
- Deleting locations

Communicates with the API Gateway via TCP transport on port 3004.

## Project setup

```bash
$ npm install
```

## Database

This microservice uses MySQL database named `locations_db` with the following configuration:
- **Host:** localhost
- **Port:** 3306
- **Username:** root
- **Password:** 1234
- **Database:** locations_db

The locations table is automatically created on first run with `synchronize: true`.

### Location Model
- `id` - Primary key (auto-increment)
- `name` - Location/branch name
- `address` - Location address
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## API Endpoints (via API Gateway)

```
POST   /locations              Create a new location
GET    /locations              List all locations
GET    /locations/:id          Get location by ID
PATCH  /locations/:id          Update location
DELETE /locations/:id          Delete location
```

## Example Requests

### Create Location
```json
POST http://localhost:3000/locations
Content-Type: application/json

{
  "name": "Downtown Branch",
  "address": "123 Main Street"
}
```

### Get All Locations
```
GET http://localhost:3000/locations
```

## Message Patterns

This microservice responds to the following message patterns:
- `create_location` - Create new location
- `find_all_locations` - Get all locations
- `find_location` - Get location by ID
- `update_location` - Update location
- `remove_location` - Delete location

## Microservice Architecture

Part of the Renting Microservices Platform:
- Runs on TCP port 3004
- Uses MySQL for persistence
- Communicates through API Gateway
- Independent and scalable

## License

This project is licensed under the MIT License
