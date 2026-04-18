import "dotenv/config"
import app from "./app/index.js"
import dbConnect from "./common/config/db.config.js"

async function main(){
    // db connection

    const PORT=process.env.PORT || 8080
    await dbConnect();
    app.listen(PORT,(req,res)=>{
        console.log(`server is running on PORT: ${PORT}`);
        
    })
    
}

main().catch((error)=>{
    console.log(error);
    process.exit(1);
    
})