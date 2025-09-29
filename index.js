

import express from 'express';
import fs from "fs";

const app= express();
app.use(express.json());

const books=[
    {id:1,name:"maths"},
    {id:2,name:"science"}
]



app.get('/',(req,res)=>{
    res.send("hello world")
});
app.get('/books',(req,res)=>{
 
    res.setHeader('content-Type','application/json');
    const  book=  fs.readFileSync("books.json",{ encoding:"utf-8",flag:"r"});
     const responseData=JSON.parse(book)

    res.json(responseData);

});

app.get("/books/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    console.log(typeof id);



    const  book=  fs.readFileSync("books.json",{ encoding:"utf-8",flag:"r"});
     const responseData=JSON.parse(book)
     const filterData= responseData.filter((items)=>{
        if(items.id === id){
            return items;
        }
     })
     res.json(filterData);

});

app.post("/books",(req,res)=>{
     const reqbody=req.body
     console.log(reqbody);

    const  book=  fs.readFileSync("books.json");
     const responseData=JSON.parse(book)
    responseData.push(reqbody)
    fs.writeFileSync("books.json",JSON.stringify(responseData));
    res.send(reqbody)

})

app.put("/books/:id",(req,res)=>{
     const reqid=parseInt(req.params.id);
     const reqbody=req.body;
      const  book=  fs.readFileSync("books.json");
     const responseData=JSON.parse(book);

     let filterData=responseData.filter((items)=>{
        if(items.id===reqid){
            return items;
        }
     })
     filterData={...filterData[0],...reqbody};
        const index = responseData.findIndex((items)=>items.id===reqid);
        responseData[index]=filterData;

         fs.writeFileSync("books.json",JSON.stringify(responseData));
    res.send(reqbody)
     

})




app.delete("/books/:id",(req,res)=>{
    const id= parseInt(req.params.id);

     const  book=  fs.readFileSync("books.json");
     const responseData=JSON.parse(book)


   
    const index = responseData.findIndex((items)=>items.id===id);

    
    responseData.splice(index,1);
    fs.writeFileSync("books.json",JSON.stringify(responseData));
    res.send({
        message:"book deleted"
    });


});

app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000/")
})