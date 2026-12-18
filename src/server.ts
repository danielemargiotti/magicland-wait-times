import express from "express";
import { attrazioni } from "./dati.js";

const app=express();
app.use(express.json());

app.get("/salute", (req,res)=>{
    res.json({stato:"ok"});
});

const PORTA=Number(process.env.PORT??3000);
app.listen(PORTA, ()=>{
    console.log(`Server in ascolto su http://localhost:${PORTA}`);
});

app.get("/attrazioni", (req,res)=>{
    const {stato}=req.query;
    if (stato===undefined){
        res.json(attrazioni);
        return;
    }
    res.json(attrazioni.filter((a)=>a.stato===stato));
});

app.get("/attrazioni/:id", (req, res) => {
    const id=Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0){
        res.status(400).json({errore: `numero non valido ${req.params.id}, deve essere intero positivo`});
        return;   
    }
    const attrazione=attrazioni.find((a)=>a.id===id);
    if (attrazione===undefined){
        res.status(404).json({errore:`attrazione ${req.params.id} non trovata`});
        return
    }
    res.json(attrazione);
});