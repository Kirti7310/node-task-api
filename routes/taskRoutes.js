const {getTasks , addTask, deleteTask} = require("../controllers/taskConrollers");

function taskRoutes(req,res)
{
    if(req.method ==="GET" && req.url === "/tasks")
    {
        return getTasks(req,res);
    }
    if(req.method === "POST" && req.url === "/tasks")
        {
            return addTask(req,res);
        } 
        if(req.method === "DELETE" && req.url.startsWith("/tasks/"))
        {
            return deleteTask(req,res);
        }

        res.writeHead(404,({"Content-type":"application/json"}));
        res.end(JSON.stringify({message:"Route not found"}));
}

module.exports = taskRoutes;