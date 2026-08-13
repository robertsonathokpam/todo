const express= require('express');
const app= express();
const cors=require('cors');
const pool=require('./db');
app.use(cors());
app.use(express.json());

// these are the routes to the todo tables 

app.post("/todos",async(req,res)=>{
    try {
       // console.log(req.body); // this means that we are able to get the data from the frontend
       const { description } = req.body;

       //in simple language, the purpose of this newtodo is we are inserting the data into the database and returning the newly created todo item as a response in the form of JSON in the res which we can use in the frontend.    
      const newTodo = await pool.query(
      "INSERT INTO todo (description) VALUES($1) RETURNING *",
      [description]
    );

    res.json(newTodo.rows[0]); //purpose of this is to return the newly created todo item as a response in the form of JSON in the res which we can use in the frontend.
    } catch (err) {
        console.error(err.message);
    }
});

//get all todos

app.get("/todos", async (req, res) => {
  try {
    const allTodos = await pool.query("SELECT * FROM todo");//this is the query to get all the todos from the database
    res.json(allTodos.rows);//this is the response to the frontend in the form of JSON which we can use in the frontend
  } catch (err) {
    console.error(err.message);
  }
});

//get a todo

app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await pool.query("SELECT * FROM todo WHERE todo_id = $1", [
      id
    ]);

    res.json(todo.rows[0]);//in simple language, the purpose of this is to get a specific todo from the database and return it as a response in the form of JSON in the res which we can use in the frontend.
    //todo means the specific todo that we want to get from the database and return it 
  } catch (err) {
    console.error(err.message);
  }
});

//update a todo

app.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;//this is the id of the todo that we want to update
    const { description } = req.body;//this is the new description that we want to update the todo with
    await pool.query(
      "UPDATE todo SET description = $1 WHERE todo_id = $2",
      [description, id]
    );//this is the query to update the todo in the database

    res.json("Todo was updated!");//this is the response to the frontend in the form of JSON which we can use in the frontend
  } catch (err) {
    console.error(err.message);
  }
});

//delete a todo

app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM todo WHERE todo_id = $1", [
      id
    ]);
    res.json("Todo was deleted!");
  } catch (err) {
    console.log(err.message);
  }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
