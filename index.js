// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views")); // create path for views
// app.use(express.static(path.join(__dirname, "public"))); // create path for style
// // Mount body parser middleware (fixed: use app.use, not app.set)
// app.use(express.urlencoded({ extended: true }));
// const { v4: uuidv4 } = require("uuid");
// uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'


import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import methodOverride from "method-override"; // optional: support ?_method=PATCH in forms

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8080;

// Mount body parsers and method-override
app.use(express.urlencoded({ extended: true })); // <-- fixes req.body undefined for form submissions
app.use(express.json()); // optional, for JSON payloads
app.use(methodOverride("_method")); // optional: enables your form-based PATCH


let posts = [
  {
    id: uuidv4(),
    username: "jyotti",
    content: "xyzfff",
  },
  {
    id: uuidv4(),

    username: "Bhalla",
    content: "yyggfgfh",
  },
];
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id,username, content });
  res.redirect("/posts");
});
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id == p.id);
  res.render("show.ejs", { post });
});
app.patch("/posts/:id", (req, res) => {
  const { id } = req.params;
  const { username, content } = req.body; // read both inputs
  const post = posts.find((p) => p.id === id);
  if (!post) return res.status(404).send("Post not found");
  post.username = username ?? post.username;
  post.content = content ?? post.content;
  res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
  let {id} = req.params;
  let post =posts.find((p)=>p.id==id);
  res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
let {id}= req.params;
posts =posts.filter((p)=>p.id!=id);
res.redirect("/posts");

});

app.listen(port, () => {
  console.log("listen to post:8080");
});
