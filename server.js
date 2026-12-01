const express = require("express");
const app = express();
app.use(express.json());

const posts = [];
let nextId = 1;
let comments = [];
let nextCommentId = 1;

app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    title: req.body.title,
    content: req.body.content,
  };
  posts.push(post);
  res.status(201).json(post);
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });
  const deleted = posts.splice(index, 1)[0];
  comments = comments.filter((c) => c.postId !== deleted.id);
  res.json(deleted);
});

app.post("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  const comment = {
    id: nextCommentId++,
    postId: post.id,
    comment: req.body.comment,
  };
  comments.push(comment);
  res.status(201).json(comment);
});

app.get("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments.filter((c) => c.postId === post.id));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});