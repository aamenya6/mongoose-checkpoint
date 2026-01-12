# Mongoose Checkpoint Project

This project demonstrates the basics of using **Mongoose** with **MongoDB** in a Node.js environment. It covers creating, reading, updating, and deleting documents in a MongoDB collection using modern **async/await syntax**.

## Features

- Connects to a MongoDB Atlas database using environment variables.
- Defines a `Person` schema with:
  - `name` (String, required)
  - `age` (Number)
  - `favoriteFoods` (Array of Strings)
- Performs basic CRUD operations:
  - Create one person
  - Create many people
  - Find people by name
  - Find one person by favorite food
  - Find by ID
  - Classic update (find → edit → save)
  - findOneAndUpdate
  - Delete one by ID
  - Delete many by name
  - Chain query helpers (sort, limit, select)

## License

Copyright <2026> <Abel Nyarunda>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.