# Mini Twitter API

A simple REST API for posts and comments, built with Node.js and Express.
Data is stored in JavaScript arrays, so it resets when the server restarts.


## API Documentation

| Method | Path | Description | Success status |
|---|---|---|---|
| POST | /posts | Create a post | 201 |
| GET | /posts | Get all posts | 200 |
| GET | /posts/:id | Get one post | 200 |
| PUT | /posts/:id | Update a post | 200 |
| DELETE | /posts/:id | Delete a post (and its comments) | 200 |
| POST | /posts/:id/comments | Add a comment to a post | 201 |
| GET | /posts/:id/comments | Get the comments of a post | 200 |

If the post id does not exist, every `/posts/:id` route (including `/posts/:id/comments`) returns status **404** with:

```json
{ "error": "Post not found" }
```

### Data models

| Object | Fields |
|---|---|
| Post | `id` (number, auto), `title` (string), `content` (string) |
| Comment | `id` (number, auto), `postId` (number), `comment` (string) |

---

### POST /posts
Creates a post.

Request body (JSON):
```json
{ "title": "Hello", "content": "My first post" }
```
Response (201):
```json
{ "id": 1, "title": "Hello", "content": "My first post" }
```

### GET /posts
Returns all posts.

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
Updates a post. Only the fields you send are changed.

Request body (JSON):
```json
{ "title": "Edited" }
```
Response (200):
```json
{ "id": 1, "title": "Edited", "content": "My first post" }
```

### DELETE /posts/:id
Deletes the post and its comments. Returns the deleted post.

Response (200):
```json
{ "id": 2, "title": "Second", "content": "Another post" }
```

### POST /posts/:id/comments
Adds a comment to the post with that id.

Request body (JSON):
```json
{ "comment": "Nice post!" }
```
Response (201):
```json
{ "id": 1, "postId": 1, "comment": "Nice post!" }
```

### GET /posts/:id/comments
Returns all comments of the post with that id.

Response (200):
```json
[
  { "id": 1, "postId": 1, "comment": "Nice post!" },
  { "id": 2, "postId": 1, "comment": "I agree" }
]
```