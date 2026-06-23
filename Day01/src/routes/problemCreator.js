

//create
//fetch 
//update //delete
const express=require("express");
const { create } = require("../models/user");

const problemRouter=express.Router();

//create
problemRouter.post("/create",createProblem);
problemRouter.patch("/:id",updateProblem);
problemRouter.delete("/:id",deleteProblem);



problemRouter.get("/:id",getProblemById);
problemRouter.get("/",getAllProblem);
problemRouter.get("/user",solvedAllProblembyUser);