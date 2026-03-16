# graphl-user

GraphQL User API built with Apollo Server.

## Prerequisites

- Node.js >= 18

## Installation

```bash
npm install
```

## Running the server

```bash
npm start
```

The server will be available at `http://localhost:4000`.

### Query examples

List all users:

```graphql
query {
  listUsers {
    id
    name
    email
    age
  }
}
```

Get user by ID:

```graphql
query {
  getUser(id: "1") {
    id
    name
    email
    age
  }
}
```

## Testing

```bash
npm test
```
