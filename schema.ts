export const typeDefs = `#graphql
    type User {
        id: ID!
        name: String!
        email: String!
        age: Int
    }

    type Query {
        getUser(id: ID!): User
        listUsers: [User]
    }
`;

export type User = {
    id: string;
    name: string;
    email: string;
    age?: number;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Kate Chopin',
    email: 'kate_chopin@gmail.com',
    age: 18
  },
   {
    id: '2',
    name: 'John Chopin',
    email: 'john_chopin@gmail.com',
    age: 30
  },
];

export const resolvers = {
    Query: {
        listUsers: () => users,
        getUser: (_: unknown, { id }: User) => users.find(user => user.id === id)
    }
};
