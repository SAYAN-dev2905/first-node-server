const http=require('http');
const PORT=5000;
http.createServer((req,res)=>{
    res.setHeader('Content-type','text/html')
    if(req.url==='/home'){
        res.write('<h1>Home Page</h1>');
        return res.end();
    }
    if (req.url==='/about'){
        res.write('<h1>About Us</h1>');
        return res.end();
    }
    if(req.url==='/contact'){
        res.write('<h1>Contact Us</h1>');
        return res.end();
    }
    else{
        res.write(`
        
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <head>
        <nav>
            <ul>
                <li><a href="/home">Home</a></li>
                <li><a href="/about">About Us</a></li>
                <li><a href="/contact">Contact Us</a></li>
            </ul>
        </nav>
    </head>
</body>
</html>



            `);
    return res.end();
    }
}).listen(PORT,()=>{
    console.log(`Server is started and running on http://localhost:${PORT}`)
})