const promise=new Promise((resolve,reject)=>{
if(NaN)
{
resolve("promises successful")
}
    else{
        reject("promises rejected/failed)")
    }



})

// /console.log(promise)

promise.then((message)=>{
    console.log(message)
})
.catch((error)=>{
    console.log(error)
})
.finally(()=>{
    console.log("application close")
})

