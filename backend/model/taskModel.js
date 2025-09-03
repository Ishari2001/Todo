
const db = require ('../config/db')

class Data {

    async  fetchData (){
        const responce = await db.execute ('SELECT * FROM task').then ((resolveData)=>{
            console.log ('resolveData', resolveData)

            return resolveData

        }).catch ((rejectData)=>{
            console.log ('rejectData', rejectData)
        })

        return responce
    }

    async addTask (blogData){

        const SQL = `INSERT INTO task (Id , title , Done) VALUES (${blogData.Id} , "${blogData.title}" , ${blogData.Done})`

        const res = await db.execute (SQL).then (res=>res).catch ((err)=>{
            throw new Error (err.message)
        })

        return res
    }



    

}

module.exports = Data