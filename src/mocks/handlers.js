import { http, HttpResponse, graphql } from 'msw';
import { getUsersWithLoans, getGenres, getBooksByGenre } from './resolvers.js';

export const handlers = [
  // Endpoint REST para usuarios y sus préstamos
  http.get('/api/users', () => {
    return HttpResponse.json({
      users: getUsersWithLoans(),
    });
  }),

  // Consultas GraphQL para géneros y libros filtrados
  graphql.query('GetGenres', () => {
    return HttpResponse.json({
      data: {
        genres: getGenres(),
      },
    });
  }),

  graphql.query('GetBooksByGenre', ({ variables }) => {
    return HttpResponse.json({
      data: {
        booksByGenre: getBooksByGenre(variables?.genre, variables?.limit),
      },
    });
  }),
];
