
import { useState } from "react";

const useFetch = ()=>{
    
    const [data , setData] = useState([])
    const [isLoading,setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false);

    const fetchData =(URL)=>{

        setIsLoading(true)
        setIsError(true)

        fetch(URL).then((res)=>{
            return res.json()
            
        }).then((data)=>{
            console.log(data)
            setData(data)
           
        })
        .catch((err)=>{
            console.log (err)
        })

        

        

    }

    const formData = (blogData)=>{
           
           setIsLoading(true)
           setIsError(true)
           const payload = JSON.stringify(blogData)

           fetch('http://localhost:5000/task/newTask',{
            method:"POST",
            headers:{
                "Content-Type":"Application/Json",
                "Accept":"Application/Json"
            },
            body:payload
           })

  

    }

    return {fetchData, formData , data ,  isLoading,isError}



}

export default useFetch