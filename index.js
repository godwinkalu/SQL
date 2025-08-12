const express = require("express")

const app = express()
app.use(express.json())
const PORT =8765
const db = require("mysql2")

const sql = db.createConnection({
  database:"THECURVE",
  user:"root",
  password:"root"
})
sql.connect((err)=>{
  if(err){
    console.log("Unable to connect to db because "+err.message)
  }else{
    console.log("Mysql connection established")
  }
})


// create a userr
app.post("/student",(req,res)=>{
  try {
const query =` insert into thecurve.studenttable(fullname,email,address,stack)values(?,?,?,?)`
const {fullName,email,address,stack } = req.body


 sql.query(query,[fullName,email,address,stack],(err,result)=>{
  if(err){
    console.log(err.sqlMessage)
    res.status(400).json({error:err.sqlMessage})
  }else{
    
  return  res.status(200).json({
      message:"new user created",
    })
  }

})
    
  } catch (error) {
    res.status(500).json({
      message:"Internal server error",
      error:error.message
    })
  }
})

// to get all students
app.get("/student",(req,res)=>{
  try {
    console.log(req.params)
    
    const query = `SELECT *  FROM thecurve.studenttable`
    sql.query(query,(err,result)=>{
      if(err){
        res.status(400).json({message:err.sqlMessage})
      }else{
        res.status(200).json({
          message:"Kindly find below all users",
          data:result
        })
      }
    })
  } catch (error) {
    res.status(500).json({
      message:"Internal server error",
      error:error.message
    })
  }
})


// get one


app.get("/student/:userinfo",(req,res)=>{

  const{userinfo}  = req.params
  const query = `select * from thecurve.studenttable where id = ${userinfo}`

  sql.query(query,(err,result)=>{
    if(err){
      res.status(400).json({
        message:err.sqlMessage
      })
      
  }else{
    res.status(200).json({
       
      message:"kindly find below the student with the above id",
      data:result
    })
  }
})

})


//

app.put("/student/:id",(req,res)=>{
  try {
    
const query = `UPDATE thecurve.studenttable set fullName =?, email = ? WHERE id =${req.params.id}`

console.log(query)
sql.query(query,[req.body.fullName,req.body.email],(err)=>{
  if(err){

    console.log(err.sqlMessage)
   return  res.status(400).json({message:err.sqlMessage})
  }

  res.status(200).json({message:"update succesfully"})
})
  } catch (error) {
      res.status(500).json({
      message:"Internal server error",
      error:error.message    })
  }

})

//delete 

app.delete("/student/:id", (req,res)=>{
 const {id} = req.params
 const query= `DELETE FROM thecurve.studentTable WHERE id = ${id}`

 sql.query(query,(err)=>{
  if(err){
    return res.status(400).json({
      message: "error",
      error:  err.message
    })
  }else{
    return res.status(200).json({
      message:"student deleted successfully",


    })
  }
 })
})
app.listen(PORT,()=>{
  console.log("my app is running on port "+PORT)
})