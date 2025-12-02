const connection = require('../../model/dbconnect');

const getcart =(req, res)=>{
    let query = 'select * from cart';
    connection.query(query,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}



const postcart =(req,res) => {
    const data = req.body;
    let query = 'INSERT INTO cart SET ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const patchcart =(req,res) => {
    const data =[req.body.qty,req.params.customerid] ;
    let query = 'UPDATE cart SET qty = ? WHERE customerid =?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const deletecart =(req,res) => {
    const data =[req.params.customerid]
    let query = 'DELETE FROM cart WHERE customerid = ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}


const putcart=(req,res) => {
    const data =[req.body.proid, req.body.qty, req.body.purchasedate,req.params.customerid] ;
    let query1 = 'UPDATE cart SET  proid =?,  qty =?, purchasedate =? WHERE customerid =?';
    connection.query(query1,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}



module.exports = {getcart, postcart, deletecart, patchcart,putcart}