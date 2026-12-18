const GET_GENRES_QUERY = `
  query GetGenres {
    genres
  }
`;

const GET_BOOKS_BY_GENRE_QUERY = `
  query GetBooksByGenre($genre: String, $limit: Int) {
    booksByGenre(genre: $genre, limit: $limit) {
      genre
      totalInGenre
      books {
        id
        title
        author
        isbn
        genre
        totalCopies
        loanedCopies
        availableCopies
        borrowers {
          loanId
          userId
          userName
          loanDate
          returnDate
        }
      }
    }
  }
`;

/**
 * Ejecuta una consulta GraphQL contra el endpoint mock /graphql.
 */
export async function graphqlRequest(query, variables = {}) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Error en consulta GraphQL (HTTP ${response.status})`);
  }

  const json = await response.json();
  if (json.errors && json.errors.length > 0) {
    throw new Error(json.errors[0].message || 'Error en respuesta GraphQL');
  }

  return json.data;
}

/**
 * Obtiene la lista de géneros literarios vía GraphQL.
 */
export async function fetchGenresGraphQL() {
  const data = await graphqlRequest(GET_GENRES_QUERY);
  return data.genres || [];
}

/**
 * Obtiene libros filtrados por género literario (máximo 10) vía GraphQL.
 */
export async function fetchBooksByGenreGraphQL(genre, limit = 10) {
  const data = await graphqlRequest(GET_BOOKS_BY_GENRE_QUERY, { genre, limit });
  return data.booksByGenre;
}
