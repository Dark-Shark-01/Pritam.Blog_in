import api from './api';
export const getBlogs = async () => (await api.get('/blogs')).data;
export const getBlog = async (id) => (await api.get(`/blogs/${id}`)).data;
export const createBlog = async (blog) => (await api.post('/blogs', blog)).data;
export const updateBlog = async (id, blog) => (await api.put(`/blogs/${id}`, blog)).data;
export const deleteBlog = async (id) => (await api.delete(`/blogs/${id}`)).data;
