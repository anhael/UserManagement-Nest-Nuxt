const nest_Ip = 'http://localhost:4000/';

import axios from 'axios';

export const getAxiosConfig = (auth_token) => {

  return {
    headers: {
      'Authorization': `Bearer ${auth_token}`,
      'Content-Type': 'application/json',
    }
  };
};

export const loginfunction = async (formData) => {
    const url = nest_Ip+ 'auth/login';

    console.log('form_data', formData)
    return axios.post(url, formData).then((response) => {
  
      const resp = response.data.access_token;
      console.log('resp', resp);
      return resp;
    });
  }

  export const editUser = async (formData) => {
    const url = nest_Ip + `users/update/${formData.id}`;

    return axios.patch(url, formData).then((response) => {
  
      const resp = response.data;
      console.log('resp', resp);
      return resp;
    });
  }

  export const registerFunction = async (formData) => {
    const url = nest_Ip+ 'auth/register';

    return axios.post(url, formData).then((response) => {
  
      const resp = response.data.access_token;
      console.log('resp', resp);
      return resp;
    });
  }

export const getChaineList = async (order) => {
  const url = nest_Ip + 'message';

  return axios.post(url, order, config)
    .then(response => {
      console.log(response);
      if (response.status !== 200) {
        throw new Error('Order not found');
      }
      const resp = response.data;

      return resp;
    })
}

export const getUserById = async (auth_token) => {
  const url = nest_Ip +'auth';
  const config = getAxiosConfig(auth_token);
  return axios.get(url, config)
    .then(response => {
      console.log(response);
      if (response.status !== 200) {
        throw new Error('Pas d\'user not found');
      }
      const resp = response.data;

      return resp;
    })
}
