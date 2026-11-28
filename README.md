# Mini Twitter API

A simple REST API for posts, built with Node.js and Express. Data is stored in a JavaScript array, so it resets when the server restarts.

## How to run

```bash
npm install
node server.js
```

The server runs on `http://localhost:3000`.

## Endpoints

| Method | Path | Description | Success status |
|---|---|---|---|
| POST | /posts | Create a post | 201 |
| GET | /posts | Get all posts | 200 |
| GET | /posts/:id | Get one post | 200 |
| PUT | /posts/:id | Update a post | 200 |
| DELETE | /posts/:id | Delete a post | 200 |
| POST | /posts/:id/comments | Add a comment to a post | 201 |
| GET | /posts/:id/comments | Get the comments of a post | 200 |

If the id does not exist, GET, PUT and DELETE on `/posts/:id` return status 404 with `{ "error": "Post not found" }`.

## Details

### POST /posts
Request body (JSON):
```json
{ "title": "Hello", "content": "My first post" }
```
Response (201):
```json
{ "id": 1, "title": "Hello", "content": "My first post" }
```

### GET /posts
Response (200):
```json
[{ "id": 1, "title": "Hello", "content": "My first post" }]
```

### GET /posts/:id
Example: `GET /posts/1`

Response (200):
```json
{ "id": 1, "title": "Hello", "content": "My first post" }
```

### PUT /posts/:id
Only the fields you send are changed.

Request body (JSON):
```json
{ "title": "Edited" }
```
Response (200):
```json
{ "id": 1, "title": "Edited", "content": "My first post" }
```

### DELETE /posts/:id
Response (200): the deleted post.
```json
{ "id": 2, "title": "Second", "content": "Another post" }
```

### POST /posts/:id/comments
Adds a comment to the post with that id. Returns 404 if the post does not exist.

Request body (JSON):
```json
{ "text": "Nice post!" }
```
Response (201):
```json
{ "id": 1, "postId": 1, "text": "Nice post!" }
```

### GET /posts/:id/comments
Returns all comments of the post with that id. Returns 404 if the post does not exist.

Response (200):
```json
[
  { "id": 1, "postId": 1, "text": "Nice post!" },
  { "id": 2, "postId": 1, "text": "I agree" }
]
```