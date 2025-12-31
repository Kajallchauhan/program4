const express = require('express');
const app = express();
const port = 3004;

app.get('/', (req,res) =>{
	res.send("Hello from Git + Docker integration. Okay Bye!");
});

app.listen(port, () => {
	console.log('server running at http://localhost:${port}');
});


