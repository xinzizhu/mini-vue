// services/userService.js
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchUser(userId) {
  try {
    const response = await axios.get(`${API_URL}/${userId}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch user ${userId}`);
  }
}

async function createUser(userData) {
  try {
    const response = await axios.post(API_URL, userData);
    return response.data;
  } catch (error) {
    throw new Error('Failed to create user');
  }
}

export { fetchUser, createUser };
