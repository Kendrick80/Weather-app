const url='https://punapi.rest/api/pun'
const getData=async()=>{
    try{
        const response=await fetch(url)
        const data=await response.json()
        console.log(data)
    }catch(error){
        console.log('Error:', error);
    }


}
getData();