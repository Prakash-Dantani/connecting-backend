// import apiClient from "./api-client";
import create from "./httpService";
export interface User {
    id: number;
    name: string;
    email: string;
    username: string;
  }
  

/*class UserService{

    getAllUser(){
        // For Cancel or abort Fetch Request
        const abortController = new AbortController();
        
        const request = apiClient
            .get<User[]>("/users", {
                signal: abortController.signal,
            });
        return {request, cancel : () => abortController.abort()}
    }

    // Delete USer
    deleteUser(user_id:number){
        
        return apiClient
        .delete("/users/" + user_id);
    }

    // Add User
    addUser(user:User){
        return apiClient
        .post("/users/", user);
    }

    //update user
    updateUser(user:User){
        return apiClient
      .patch("/users/" + user.id, user);
    }
}*/

export default create('/users');