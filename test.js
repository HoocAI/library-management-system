const apiUrl = 'http://localhost:5000/books';

async function runTests() {
  try {
    console.log('--- Testing GET /books ---');
    let res = await fetch(apiUrl);
    console.log('Status:', res.status);
    
    console.log('\n--- Testing POST /books ---');
    const newBook = {
      title: 'The Guide',
      author: 'R. K. Narayan',
      isbn: '978-0143028120',
      genre: 'Fiction',
      publisher: 'Penguin Books',
      totalCopies: 10,
      publicationYear: 1958
    };
    res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBook)
    });
    console.log('Status:', res.status);
    const book = await res.json();
    console.log('Response Body:', book);
    
    const bookId = book._id;
    if (bookId) {
      console.log('\n--- Testing GET /books/:id ---');
      res = await fetch(`${apiUrl}/${bookId}`);
      console.log(`Status:`, res.status);
      
      console.log('\n--- Testing GET /books/search?title=Guide ---');
      res = await fetch(`${apiUrl}/search?title=Guide`);
      console.log('Status:', res.status);
      const searchRes = await res.json();
      console.log('Search Results Count:', searchRes.length);

      console.log('\n--- Testing PUT /books/:id ---');
      res = await fetch(`${apiUrl}/${bookId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ availableCopies: 8 })
      });
      console.log(`Status:`, res.status);

      console.log('\n--- Testing DELETE /books/:id ---');
      res = await fetch(`${apiUrl}/${bookId}`, { method: 'DELETE' });
      console.log(`Status:`, res.status);
    }
    
    console.log('\nAll tests complete.');
  } catch (error) {
    console.error('Test execution error:', error);
  }
}

runTests();
