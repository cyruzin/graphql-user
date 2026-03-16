import { ApolloServer } from '@apollo/server';
import { typeDefs, resolvers, users } from './schema';

describe('GraphQL User API', () => {
  let server: ApolloServer;

  beforeAll(() => {
    server = new ApolloServer({ typeDefs, resolvers });
  });

  describe('Query listUsers', () => {
    it('should return all users', async () => {
      const response = await server.executeOperation({
        query: `query { listUsers { id name email age } }`,
      });

      expect(response.body.kind).toBe('single');
      if (response.body.kind === 'single') {
        expect(response.body.singleResult.errors).toBeUndefined();
        expect(response.body.singleResult.data?.listUsers).toEqual(users);
      }
    });

    it('should return only the requested fields', async () => {
      const response = await server.executeOperation({
        query: `query { listUsers { id name } }`,
      });

      expect(response.body.kind).toBe('single');
      if (response.body.kind === 'single') {
        expect(response.body.singleResult.errors).toBeUndefined();
        const result = response.body.singleResult.data?.listUsers as any[];
        expect(result).toHaveLength(2);
        expect(result[0]).toEqual({ id: '1', name: 'Kate Chopin' });
        expect(result[1]).toEqual({ id: '2', name: 'John Chopin' });
      }
    });
  });

  describe('Query getUser', () => {
    it('should return a user by id', async () => {
      const response = await server.executeOperation({
        query: `query GetUser($id: ID!) { getUser(id: $id) { id name email age } }`,
        variables: { id: '1' },
      });

      expect(response.body.kind).toBe('single');
      if (response.body.kind === 'single') {
        expect(response.body.singleResult.errors).toBeUndefined();
        expect(response.body.singleResult.data?.getUser).toEqual({
          id: '1',
          name: 'Kate Chopin',
          email: 'kate_chopin@gmail.com',
          age: 18,
        });
      }
    });

    it('should return the second user by id', async () => {
      const response = await server.executeOperation({
        query: `query GetUser($id: ID!) { getUser(id: $id) { id name email age } }`,
        variables: { id: '2' },
      });

      expect(response.body.kind).toBe('single');
      if (response.body.kind === 'single') {
        expect(response.body.singleResult.errors).toBeUndefined();
        expect(response.body.singleResult.data?.getUser).toEqual({
          id: '2',
          name: 'John Chopin',
          email: 'john_chopin@gmail.com',
          age: 30,
        });
      }
    });

    it('should return null for a non-existent id', async () => {
      const response = await server.executeOperation({
        query: `query GetUser($id: ID!) { getUser(id: $id) { id name email age } }`,
        variables: { id: '999' },
      });

      expect(response.body.kind).toBe('single');
      if (response.body.kind === 'single') {
        expect(response.body.singleResult.errors).toBeUndefined();
        expect(response.body.singleResult.data?.getUser).toBeNull();
      }
    });
  });
});
