const http = require('http');

const PORT = 3000;

// In-memory array containing sample student records
let students = [
  { id: 1, name: 'Aarav', age: 20 }
];

// Helper to send JSON responses
const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};

// Helper to read and parse JSON request body
const parseBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // GET /students -> return all students
  if (method === 'GET' && url === '/students') {
    return sendJSON(res, 200, students);
  }

  // POST /students -> create a new student
  if (method === 'POST' && url === '/students') {
    try {
      const { name, age } = await parseBody(req);
      if (!name || typeof name !== 'string' || typeof age !== 'number') {
        return sendJSON(res, 400, { error: 'Invalid student data. Provide name (string) and age (number).' });
      }
      const newStudent = { id: Date.now(), name, age };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch {
      return sendJSON(res, 400, { error: 'Invalid JSON body' });
    }
  }

  // Match /students/{id}
  const match = url.match(/^\/students\/(\d+)$/);

  // PUT /students/{id} -> update an existing student
  if (method === 'PUT' && match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }
    try {
      const { name, age } = await parseBody(req);
      if (!name || typeof name !== 'string' || typeof age !== 'number') {
        return sendJSON(res, 400, { error: 'Invalid student data. Provide name (string) and age (number).' });
      }
      students[index] = { id, name, age };
      return sendJSON(res, 200, students[index]);
    } catch {
      return sendJSON(res, 400, { error: 'Invalid JSON body' });
    }
  }

  // DELETE /students/{id} -> delete a student
  if (method === 'DELETE' && match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }
    students.splice(index, 1);
    return sendJSON(res, 200, { message: 'Student deleted' });
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
