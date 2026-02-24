import { api, Showuser } from "./api.js";

async function GetUser() {
    try {
        let resonse = await axios.get(api)
        Showuser(resonse.data)
    } catch (error) {
        console.error(error);

    }


}

async function DeletUser(id) {
    try {
        await axios.delete(`${api}/${id}`)
        GetUser()
    } catch (error) {
        console.error(error);

    }
}

async function PosUser(obj) {
    try {
        await axios.post(api, obj)
    }
    catch (error) {
        console.error(error);

    }
    GetUser()
}



async function EditUser(id, obj) {
    try {
        await axios.put(`${api}/${id}`, obj)
        GetUser()
    } catch (error) {
        console.error(error);
    }
}

GetUser()

export { GetUser, DeletUser, PosUser, EditUser }