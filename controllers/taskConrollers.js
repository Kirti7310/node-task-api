const  {readData,writeData}  = require("../utils/fileHandler");

async function getTasks(req,res)
{
    const tasks =  await readData();
    res.writeHead(200,{"Content-type":"application/json"});

    res.end(JSON.stringify(tasks));
}

async function addTask(req,res)
{
let body ="";
req.on("data",chunk => 
{
    body +=chunk.toString();
});

req.on("end",async ()=>
{
    const tasks =await readData();
    const newtask = JSON.parse(body);
     const task = {
            id: Date.now(),
            title: newtask.title
        };

        tasks.push(task);
        await writeData(tasks);

     res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify(task));
    });
}

async function deleteTask(req,res)
{
    const id = parseInt(req.url.split("/")[2]);
    let tasks = await readData();
    tasks = tasks.filter(task => task.id !== id);
    await writeData(tasks);

    res.writeHead(200, {"Content-Type":"application/json"});
    res.end(JSON.stringify({message:"Task deleted successfully"}));
}
module.exports = { getTasks, addTask, deleteTask };