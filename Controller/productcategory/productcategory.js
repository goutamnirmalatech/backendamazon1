const connection = require('../../model/dbconnect');

const getproductcategory =(req, res)=>{
    let query = 'select * from productcategory';
    connection.query(query,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const postproductcategory =(req,res) => {
    const data = req.body;
    let query = 'INSERT INTO productcategory SET ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const patchproductcategory =(req,res) => {
    const data =[req.body.cname,req.params.cid] ;
    let query = 'UPDATE productcategory SET cname = ? WHERE cid =?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const deleteproductcategory =(req,res) => {
    const data =[req.params.cid]
    let query = 'DELETE FROM productcategory WHERE cid = ?';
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



module.exports = {getproductcategory, postproductcategory, deleteproductcategory, patchproductcategory}