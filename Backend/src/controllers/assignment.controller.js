import client from "../config/db.js";
import dotenv from "dotenv";
import Attempt from "../models/attempt.model.js";

dotenv.config();

export async function getAssignments(req,res) {
    try{
    const result = await client.query("SELECT * FROM assignments");
    res.json(result.rows);
    }catch(error){
    console.error(error);
    res.status(500).json({ message: "Error fetching assignments" });
    }
};

export async function getAssignmentById(req, res) {
  try {
    const { id } = req.params;

    const result = await client.query(
      "SELECT * FROM assignments WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json(result.rows[0]);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching assignment" });
  }
}

export async function executeQuery(req,res) {
    try{
        const {query} = req.body;

        if(!query){
            return res.status(400).json({message: "Query is required"});
        }

        if(!query.trim().toLowerCase().startsWith("select")){
            return res.status(400).json({message: 'Only SELECT queries are allowed'});
        }

         const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery.startsWith("select") || cleanQuery.includes(";")) {
      return res.status(400).json({
        message: "Only single SELECT queries are allowed"
      });
    }
       
        const result= await client.query(query);

  await Attempt.create({
  assignmentId: req.body.assignmentId,
  query: req.body.query,
  result: result.rows,
});
        res.json(result.rows);
    }catch(error){
  await Attempt.create({
    assignmentId: req.body.assignmentId,
    query: req.body.query,
    error: error.message,
  });

  console.log(error);
  res.status(500).json({message: error.message});
    }
}

export async function getSampleData(req,res) {
    try{
      const schema = await client.query(
        `SELECt column_name, data_type FROM information_schema.columns WHERE table_name = 'users';`
      );

      const data = await client.query('SELECT * FROM users LIMIT 5');
      res.json({schema: schema.rows,sampleData: data.rows});

    }catch(error){
       console.log(error);
       res.status(500).json({message: "Error fetching sample data"});
    }
}

export const getHint = async (req, res) => {
  try {
    const { assignmentId, userQuery } = req.body;

    if (!assignmentId) {
      return res.status(400).json({ message: "Assignment ID required" });
    }

    const assignmentResult = await client.query(
      "SELECT * FROM assignments WHERE id = $1",
      [assignmentId]
    );

    const assignment = assignmentResult.rows[0];
    console.log("Assigment details"+assignment);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const prompt = `
You are a SQL tutor.

Assignment:
${assignment.question}

Student Query:
${userQuery}

Give only 2 short hints.
Do NOT provide the full SQL solution.
Do NOT write the complete query.
Only guide the student.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_KEY}`
        },
        body: JSON.stringify({
         model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are a helpful SQL tutor." },
            { role: "user", content: prompt }
          ],
          temperature: 0.3
        })
      }
    );

    const data = await response.json();

    console.log("Groq response:", data);

    const hint =
      data?.choices?.[0]?.message?.content ||
      "Could not generate hint.";

    res.json({ hint });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Hint generation failed" });
  }
};