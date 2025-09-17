import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addFunction,updateFunction,deleteFunction } from "./components/ReduxActions"


const ReduxCrud = () => {
    const [data,setdata] = useState({
        name:"",
        age:""
    })
    const alldata = useSelector((i)=>i.data)
    const [id,setId] = useState(null)
    const Dispatch = useDispatch()
    const handleChange = (e) => {
        const {name,value} = e.target
        setdata({...data,
            [name]:value
        })
    }

      const saveData =(e)=> {
        e.preventDefault()

     if (id!==null) {
         Dispatch(updateFunction(id,data))
     }else {
        Dispatch(addFunction(data))
     }
        setId(null)
        setdata({name:"",age:""})
      }

      const editFunc = (id) => {
        const edited = alldata.find((i,index)=>index ===id)
        setdata(edited)
        setId(id)
        }    


return (
    <div className="container-fluid">
    <form action="" onSubmit={saveData}>
        <label htmlFor="Name">Name</label>
        <input type="text" value={data.name} onChange={handleChange} name="name" />
        <br />
        <label htmlFor="Age">Age</label>
        <input type="number" value={data.age} name="age" onChange={handleChange} />
<br />
        <input type="submit" value={`${id!==null?"Update":"Save"}`}   />

    </form>

    <br />
    <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Age</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                alldata.map((i,index)=>{
                    return (
                        
            <tr key={index}>
                <td>{index+1}</td>
                <td>{i.name}</td>
                <td>{i.age}</td>
                <td>
                    <button onClick={()=>editFunc(index)}>Edit</button>
                    <button onClick={()=>Dispatch(deleteFunction(index))}>Delete</button>
                </td>
            </tr>
                    )
                })
            }
        </tbody>
    </table>

    </div>
)
   
}

export default ReduxCrud;