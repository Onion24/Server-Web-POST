const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

const porta = 3000;

const server = http.createServer((req,res) => {
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;
    
    if(pathname.endsWith(".css")){
        const pathCss = path.join(__dirname,pathname);
        fs.readFile(pathCss,(err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("File CSS non trovato");
            }
            res.writeHead(200, {"Content-Type":"text/css"});
            res.end(data);
        });
        return;
    };

    if(pathname == "/"){
        fs.readFile("index.html", (err,data) => {
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);
        });
    }
    else if(pathname == "/contatti"){
        fs.readFile("contatti.html", (err,data) => {
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);
        });      
    }
    else if(pathname == "/contatto"){
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const params = new URLSearchParams(body);
            const nome = params.get("nome");
            const cognome = params.get("cognome");
            const matricola = params.get("matricola");
            const email = params.get("email");
            const telefono = params.get("telefono");
            const regione = params.get("regione");
            const richieste = params.get("richieste");

            if(!nome || !cognome || !matricola || !email || !telefono || !regione || !richieste){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Tutti i campi devono essere compilati");
            }

            if(!/^[A-Za-z]{3,}/.test(nome)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Nome troppo corto o con caratteri non validi");
            }

            if(!/^[A-Za-z]{4,}/.test(cognome)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Cognome troppo corto o con caratteri non validi");
            }

            if(!/^[0-9]{1,}/.test(matricola)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Matricola non valida");    
            }

            if(!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("E-Mail non valida");   
            }

            if(!/^[0-9]{10,}/.test(telefono)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Telefono troppo corto o non valido");                
            }

            res.writeHead(200, {"Content-Type":"text/plain"})
            return res.end("Form compilato correttamente");
        });
    }
    else{
        res.writeHead(404, {"Content-Type":"text/plain"})
        res.end("Pagina non trovata");
    }
});

server.listen(porta, () => console.log("Server attivo su http://127.0.0.1:3000"));
