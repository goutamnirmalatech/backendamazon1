const connection = require('../../model/dbconnect');

const getproduct =(req, res)=>{
    let query = 'select * from product';
    connection.query(query,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const postproduct =(req,res) => {
    const data = req.body;
    let query = 'INSERT INTO product SET ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const putproduct =(req,res) => {
    const data =[req.body.proname,req.body.proqty,req.body.proprice,req.body.pid,req.body.cid,req.params.proid] ;
    let query1 = 'UPDATE product SET proname = ?, proqty = ?, proprice = ?, pid =?, cid =? WHERE proid =?';
    connection.query(query1,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const patchproduct =(req,res) => {
    const data =[req.body.proprice,req.params.proid] ;
    let query = 'UPDATE product SET  proprice = ? WHERE proid =?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const deleteproduct =(req,res) => {
    const data =[req.params.proid]
    let query = 'DELETE FROM product WHERE proid = ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}



module.exports = {getproduct, postproduct, deleteproduct, patchproduct,putproduct}