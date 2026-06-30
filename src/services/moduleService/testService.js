// import {
//   createComman,
//   getComman,
//   updateComman,
//  deleteComman,
// } from "../commanService";

import { 
  createComman,
  getComman,
  updateComman,
// deleteComman
 } from "../comman/commanService"
//import { API_CONFIG } from "../../config";
import * as API from '../../constants/endpoints'


export const ContactService = {
  getRoleNames: () => getComman(API.ROLE.GET_ALL_ROLE),

//  getUserById: (id) => getComman(`${USER_URL}/${id}`),

 createUser: (data) => {
    const formatted = {...data};
    return createComman(`${API.ROLE.CREATE_ROLE}`, formatted);
  },

  // updateUser: (id, data) =>
  //   updateComman(`${USER_URL}/${id}`, data),

   updateRoleName: (data) => {
    const formatted = {...data};
    return updateComman(`${API.ROLE.UPDATE_ROLE_NAME}`, formatted);
  },

//  deleteUser: (id) => deleteComman(`${USER_URL}/${id}`),
};