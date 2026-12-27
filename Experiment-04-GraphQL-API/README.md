# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using Express and `express-graphql`, define a `Student` schema with resolvers, and query student records via GraphiQL.

## Steps to Run
1. Open terminal in `Experiment-04-GraphQL-API`
2. Run `node server.js`
3. Open `http://localhost:4000/graphql` in a browser
4. Execute the `students` and `student(id: "1")` queries in GraphiQL
5. Stop the server with `Ctrl+C`

## Result
The GraphQL endpoint returns JSON responses containing only the requested fields for both all students and a single student by ID.
