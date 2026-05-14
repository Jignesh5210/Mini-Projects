const User = require('./models/User')

const handleRequest = async (req, res) => {

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST,DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');


    if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        return res.end();
    }

    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/api/users' && req.method === 'GET') {

        res.statusCode = 200;


        const data = await User.find({}).sort({ _id: -1 });
        return res.end(JSON.stringify(data))
    }

    if (req.url === '/api/users' && req.method === 'POST') {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        })

        req.on("end", async () => {
            try {
                const parsedData = JSON.parse(body);
                const savedTodo = await User.create({ todoData: parsedData.todoData })
                res.statusCode = 200;
                res.end(JSON.stringify({ message: "Todo Data is saved", todo: savedTodo }))
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Invalid data or JSON format' }));
            }
        });
        return
    }


    if (req.url.startsWith('/api/users/') && req.method === 'DELETE') {
        try {
            
            const id = req.url.split('/')[3];
            console.log("Backend received request to delete ID:", id);

            if (!id || id === 'undefined') {
                res.statusCode = 400;
                return res.end(JSON.stringify({ error: 'No valid ID provided' }));
            }

            await User.findByIdAndDelete(id);

            res.statusCode = 200;
            res.end(JSON.stringify({ message: "Item deleted successfully" }));
        } catch (error) {
            console.log("Delete Error:", error.message); 
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Failed to delete item' }));
        }
        return;
    }
}


module.exports = handleRequest;