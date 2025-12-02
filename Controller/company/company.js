const connection = require('../../model/dbconnect');

const getcompany =(req, res)=>{
    let query = 'select * from company';
    connection.query(query,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const postcompany =(req,res) => {
    const data = req.body;
    let query = 'INSERT INTO company SET ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const patchcompany =(req,res) => {
    const data =[req.body.pname,req.params.pid] ;
    let query = 'UPDATE company SET pname = ? WHERE pid =?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const deletecompany =(req,res) => {
    const data =[req.params.pid]
    let query = 'DELETE FROM company WHERE pid = ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

// const putcompany =(req,res) => {
//     const data =[req.body.comname,req.params.comid] ;
//     let query1 = 'UPDATE company SET comname = ? WHERE comid =?';
//     connection.query(query1,data,function(error,result){
//         if(error){
//             console.log('error',error.sqlMessage)
//         }
//         else{
//             res.send(result);
//         }
//     })
// }



module.exports = {getcompany, postcompany, deletecompany, patchcompany}