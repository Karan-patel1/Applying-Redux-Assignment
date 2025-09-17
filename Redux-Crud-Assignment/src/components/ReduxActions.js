export const ins = "INSERT";
export const upd = "UPDATE";
export const del = "DELETE";

export const addFunction = (data) => {
    return {
    type:ins,
    payload:data
  }
}

export const updateFunction= (id,data) => {
    return {
        type:upd,
        payload:{id,data}
    }
}

export const deleteFunction =(id) => {
   return {
    type:del,
    payload:id
   }
}

