const connection = require('../../model/dbconnect');

const getcustomer =(req, res)=>{
    let query = 'select * from customer';
    connection.query(query,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const postcustomer =(req,res) => {
    const data = req.body;
    let query = 'INSERT INTO customer SET ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const putcustomer =(req,res) => {
    const data =[req.body.customername,req.body.mobile,req.body.address,req.body.password,req.params.customerid] ;
    let query1 = 'UPDATE customer SET customername = ?, mobile = ?, address = ?, password =? WHERE customerid =?';
    connection.query(query1,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const patchcustomer =(req,res) => {
    const data =[req.body.mobile,req.params.customerid] ;
    let query = 'UPDATE customer SET  mobile = ? WHERE customerid =?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}

const deletecustomer =(req,res) => {
    const data =[req.params.customerid]
    let query = 'DELETE FROM customer WHERE customerid = ?';
    connection.query(query,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}



module.exports = {getcustomer, postcustomer, deletecustomer, patchcustomer,putcustomer}